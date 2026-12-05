import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ShellLayout from "@/components/layout/ShellLayout";
import { isMockCompanyId } from "@/lib/mock-companies";
import { findLocalPreviewCompany } from "@/lib/local-preview-companies";
import { prisma } from "@/lib/prisma";
import { getSessionWithUser } from "@/lib/session";
import { getDashboardAgent } from "@/lib/agents";
import type { AgentCardData } from "@/lib/agent-shared";
import CompanyFicha from "./CompanyFicha";
import type { CompanyMock, DocumentLink } from "@/lib/mock-companies";
import { SITE_URL, SITE_NAME, getBreadcrumbSchema } from "@/lib/seo";
import { publicListingName } from "@/lib/company-display-names";
import { ensureCompanyReference } from "@/lib/company-reference";
import { buyerCanAccessCompanyDocuments, buyerCanOpenCompanyDriveFolder } from "@/lib/company-drive-access";
import { resolveBuyerDocuments } from "@/lib/buyer-documents";
import { getCompanyDocumentsDriveUrl } from "@/lib/company-display";

type Props = { params: Promise<{ id: string }> };

async function getCompanyById(
  id: string,
  viewerId?: string | null
): Promise<{ company: CompanyMock; unpublishedPreview: boolean } | null> {
  if (isMockCompanyId(id)) return null;
  if (process.env.NODE_ENV === "development") {
    const preview = findLocalPreviewCompany(id);
    if (preview) return { company: preview, unpublishedPreview: false };
  }

  const company = await prisma.company.findUnique({
    where: { id },
    include: {
      deals: { orderBy: { createdAt: "desc" }, take: 1 },
      valuations: { orderBy: { createdAt: "desc" }, take: 1 },
      companyFiles: {
        where: { kind: "image" },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        take: 12,
        select: { id: true },
      },
    },
  });
  if (!company || company.removedAt) return null;

  const latestDeal = company.deals[0] ?? null;
  const published = latestDeal?.published === true;
  if (!published) {
    if (!viewerId) return null;
    const viewer = await prisma.user.findUnique({
      where: { id: viewerId },
      select: { role: true },
    });
    if (company.ownerId !== viewerId && viewer?.role !== "ADMIN") return null;
  }

  const reference =
    company.reference ?? (await ensureCompanyReference(company.id));

  const deal = latestDeal;
  const val = company.valuations[0];
  const docLinks = company.documentLinks as DocumentLink[] | null | undefined;
  const imgFiles = company.companyFiles;
  const heroFile = imgFiles[0];
  const galleryImageSrcs =
    imgFiles.length > 1
      ? imgFiles.slice(1).map((f) => `/api/companies/${company.id}/files/${f.id}`)
      : [];
  const mapped: CompanyMock = {
    id: company.id,
    name: publicListingName(deal?.title),
    sector: company.sector,
    location: company.location,
    sectorSubcategory: company.sectorSubcategory,
    revenueGrowthPercent: company.revenueGrowthPercent,
    arr: company.arr,
    yearsOperating: company.yearsOperating,
    revenue: company.revenue?.trim() || "—",
    ebitda: company.ebitda ?? "—",
    exerciseResult: company.exerciseResult?.trim() || null,
    gmv: company.gmv ?? null,
    employees: company.employees ?? null,
    description: company.description ?? "Sin descripción.",
    // Solo se adjunta a la ficha si el usuario está autenticado (ver abajo).
    sellerDescription: company.sellerDescription ?? null,
    documentLinks: Array.isArray(docLinks) ? docLinks : null,
    buyerTeaserUrl: company.buyerTeaserUrl?.trim() || null,
    buyerDocuments: resolveBuyerDocuments(company.buyerDocuments, company.buyerTeaserUrl),
    attachmentsApproved: company.attachmentsApproved ?? false,
    heroImageSrc: heroFile ? `/api/companies/${company.id}/files/${heroFile.id}` : null,
    galleryImageSrcs,
    valuationSaleMin: val?.salePriceMin ?? null,
    valuationSaleMax: val?.salePriceMax ?? null,
    reference,
  };
  return { company: mapped, unpublishedPreview: !published };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const loaded = await getCompanyById(id);
  if (!loaded) return { title: "Empresa no encontrada" };
  const company = loaded.company;
  const title = `${company.name} | Empresa en venta | ${SITE_NAME}`;
  const description =
    company.description && company.description !== "Sin descripción."
      ? company.description.slice(0, 160) + (company.description.length > 160 ? "…" : "")
      : `${company.name} en venta en España. Sector ${company.sector}. Ficha en el marketplace líder Diligenz para comprar empresas.`;
  const url = `${SITE_URL}/companies/${id}`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      type: "website",
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function CompanyDetailPage({ params }: Props) {
  const { id } = await params;
  const session = await getSessionWithUser();
  const userId = session?.userId ?? null;
  const loaded = await getCompanyById(id, userId);
  if (!loaded) notFound();
  const { company, unpublishedPreview } = loaded;
  const isLoggedIn = Boolean(userId);

  let isOwner = false;
  let isAdmin = false;
  let buyerDocumentAccess = false;
  let buyerDriveAccess = false;
  let agent: AgentCardData | null = null;
  if (userId) {
    agent = (await getDashboardAgent(userId)).agent;
  }
  const companyDriveUrl = getCompanyDocumentsDriveUrl(company.documentLinks);
  if (userId && !isMockCompanyId(id)) {
    const [companyRow, user, infoRequest] = await Promise.all([
      prisma.company.findUnique({
        where: { id },
        select: { ownerId: true, buyerDocuments: true, buyerTeaserUrl: true },
      }),
      prisma.user.findUnique({ where: { id: userId }, select: { role: true } }),
      prisma.userCompanyInterest.findFirst({
        where: { userId, companyId: id, type: "REQUEST_INFO" },
        select: { status: true },
      }),
    ]);
    isOwner = companyRow?.ownerId === userId;
    isAdmin = user?.role === "ADMIN";
    buyerDocumentAccess = buyerCanAccessCompanyDocuments({
      requestStatus: infoRequest?.status,
      attachmentsApproved: company.attachmentsApproved ?? false,
      buyerDocuments: companyRow?.buyerDocuments,
      buyerTeaserUrl: companyRow?.buyerTeaserUrl,
    });
    buyerDriveAccess = buyerCanOpenCompanyDriveFolder({
      requestStatus: infoRequest?.status,
      driveFolderUrl: companyDriveUrl,
    });
  }

  const resolvedBuyerDocs = company.buyerDocuments ?? [];
  const showBuyerDocumentsPreview = (isAdmin || isOwner) && resolvedBuyerDocs.length > 0;
  const driveFolderUrl =
    companyDriveUrl && (isOwner || isAdmin || buyerDriveAccess) ? companyDriveUrl : null;

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Inicio", url: SITE_URL },
    { name: "Empresas en venta", url: `${SITE_URL}/companies` },
    { name: company.name, url: `${SITE_URL}/companies/${id}` },
  ]);

  const companyForFicha: CompanyMock = {
    ...company,
    // Confidencialidad: no serializar nombre real ni texto del vendedor a anónimos.
    sellerDescription: isLoggedIn ? company.sellerDescription : null,
    documentLinks: isOwner || isAdmin ? company.documentLinks : null,
    buyerDocuments:
      buyerDocumentAccess || showBuyerDocumentsPreview ? resolvedBuyerDocs : null,
    buyerTeaserUrl: null,
  };

  return (
    <ShellLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-8">
          <Link
            href="/companies"
            className="text-sm text-[var(--brand-primary)] hover:underline"
          >
            ← Volver a empresas
          </Link>
          {unpublishedPreview && (
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
              Este anuncio todavía no está publicado. Solo lo ves tú, para revisar cómo quedará en la web.
            </p>
          )}
          <CompanyFicha
            company={companyForFicha}
            isLoggedIn={isLoggedIn}
            isOwner={isOwner}
            isAdmin={isAdmin}
            agent={agent}
            viewerName={session?.user.name?.trim() || ""}
            viewerEmail={session?.user.email ?? ""}
            documentCount={
              isLoggedIn
                ? (buyerDocumentAccess || showBuyerDocumentsPreview ? resolvedBuyerDocs.length : 0) +
                  (driveFolderUrl ? 1 : 0)
                : 0
            }
            driveFolderUrl={driveFolderUrl}
          />
        </div>
      </div>
    </ShellLayout>
  );
}
