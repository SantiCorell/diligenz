import Link from "next/link";
import { redirect } from "next/navigation";
import { getUserDniPendingReview } from "@/lib/user-documents/dni-status";
import { isUserProfileComplete } from "@/lib/user-profile-complete";
import { getSessionWithUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import UserDrivePanel from "@/components/dashboard/UserDrivePanel";
import ProfileEditor from "@/components/dashboard/ProfileEditor";
import ProfileCheckIndicator from "@/components/dashboard/ProfileCheckIndicator";
import DeleteAccountSection from "@/components/dashboard/DeleteAccountSection";

export default async function DashboardProfilePage() {
  const session = await getSessionWithUser();
  if (!session) redirect("/login");

  const user = session.user;
  const profileComplete = isUserProfileComplete(user);

  const dniPendingReview = await getUserDniPendingReview(user.id, user.dniVerified);
  const pendingDeletion = await prisma.accountDeletionRequest.findFirst({
    where: { userId: user.id, status: "PENDING" },
    select: { id: true },
  });
  const isBuyer = user.role === "BUYER" || user.role === "ADMIN";
  const isSellerOnly = user.role === "SELLER";
  const isProfessional = user.role === "PROFESSIONAL";
  const hasOwnDrive = Boolean(user.documentsDriveFolderUrl?.trim());
  const driveLabel =
    user.role === "PROFESSIONAL"
      ? "Drive profesional"
      : user.role === "SELLER"
        ? "Drive vendedor"
        : "Drive comprador";

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[var(--brand-primary)]">Mi perfil</h1>
        <p className="mt-2 text-sm sm:text-base text-[var(--foreground)] opacity-90">
          Estado de verificación arriba en el panel; aquí puedes editar tus datos de contacto cuando
          quieras.
        </p>
      </div>

      <div className="rounded-2xl border border-[var(--brand-primary)]/10 bg-white shadow-md p-6">
        <h2 className="text-lg font-semibold text-[var(--brand-primary)] mb-4">
          Completar verificación
        </h2>
        <ul className="space-y-3 text-sm text-[var(--foreground)]">
          <CheckRow
            ok={user.ndaSigned}
            label={
              user.role === "PROFESSIONAL"
                ? "Acuerdo de colaboración"
                : user.role === "SELLER"
                  ? "Mandato de venta"
                  : "Mandato de compra"
            }
            href="/dashboard/nda"
          />
          <CheckRow
            ok={hasOwnDrive}
            pending={!hasOwnDrive}
            label={driveLabel}
            note="Pendiente"
          />
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-[var(--foreground)]/70">
          Con el mandato firmado, el perfil queda verificado.
          {!hasOwnDrive
            ? " El Drive lo prepara el equipo de Diligenz. No tienes que hacer nada."
            : ""}
        </p>
      </div>

      <div className="rounded-2xl border border-[var(--brand-primary)]/10 bg-white shadow-md p-6 space-y-2">
        <h2 className="text-lg font-semibold text-[var(--brand-primary)]">Datos de la cuenta</h2>
        <p className="text-xs text-[var(--foreground)] opacity-70 pb-2">
          Modifica nombre y teléfono. El email no se puede cambiar aquí.
        </p>
        <ProfileEditor
          email={user.email}
          initialName={user.name}
          initialPhone={user.phone}
        />
        <div className="pt-2 border-t border-[var(--brand-primary)]/10 space-y-2">
          <p className="flex items-center gap-2.5 text-sm text-[var(--foreground)]">
            <ProfileCheckIndicator state={profileComplete ? "done" : "todo"} />
            <span>Perfil completo</span>
          </p>
          <p className="text-xs text-[var(--foreground)] opacity-65">
            Rol:{" "}
            <span className="font-medium">
              {user.role === "BUYER" && "Comprador"}
              {user.role === "SELLER" && "Vendedor"}
              {user.role === "PROFESSIONAL" && "Profesional"}
              {user.role === "ADMIN" && "Administrador"}
            </span>
          </p>
        </div>
      </div>

      {isProfessional && (
        <div className="rounded-2xl border border-dashed border-[var(--brand-primary)]/20 bg-[var(--brand-bg)]/40 p-6">
          <h2 className="text-lg font-semibold text-[var(--brand-primary)]">Documentación</h2>
          <p className="mt-2 text-sm text-[var(--foreground)] opacity-90">
            Acuerdo de colaboración, verificación de identidad y documentos asociados a tu cuenta
            profesional.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/dashboard/nda"
              className="inline-flex rounded-xl px-5 py-2.5 text-sm font-semibold bg-[var(--brand-primary)] text-white hover:opacity-95"
            >
              Firmar acuerdo / mandato
            </Link>
          </div>
        </div>
      )}

      {(isSellerOnly || isProfessional || isBuyer) && (
        <DniDrivePanel
          driveUrl={user.dniLinkUrl?.trim() || ""}
          verified={user.dniVerified}
          pending={dniPendingReview}
        />
      )}

      {isSellerOnly && (
        <UserDrivePanel
          title="Google Drive (vendedor)"
          driveUrl={
            user.documentsDriveFolderUrl?.trim() ||
            process.env.NEXT_PUBLIC_SELLER_DOCUMENTS_DRIVE_URL?.trim() ||
            ""
          }
          description="Abre la carpeta de Google Drive enlazada en tu ficha para subir o consultar archivos."
        />
      )}

      {isProfessional && (
        <UserDrivePanel
          title="Google Drive (profesional)"
          driveUrl={user.documentsDriveFolderUrl?.trim() || ""}
          description="Abre la carpeta de Google Drive enlazada en tu ficha."
        />
      )}

      {isBuyer && (
        <UserDrivePanel
          title="Google Drive (comprador)"
          driveUrl={
            user.documentsDriveFolderUrl?.trim() ||
            process.env.NEXT_PUBLIC_BUYER_DOCUMENTS_DRIVE_URL?.trim() ||
            ""
          }
          description="Abre la carpeta de Google Drive enlazada en tu ficha. Aquí está la documentación que el equipo Diligenz comparte contigo."
        />
      )}

      <DeleteAccountSection initialPending={Boolean(pendingDeletion)} />

      <div className="flex flex-wrap gap-4">
        <Link
          href="/dashboard/nda"
          className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
        >
          Ir a firmar mandato
        </Link>
        {isBuyer && (
          <Link
            href="/dashboard/buyer"
            className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
          >
            ← Volver al panel del comprador
          </Link>
        )}
        {isSellerOnly && (
          <Link
            href="/dashboard/seller"
            className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
          >
            ← Volver al panel del vendedor
          </Link>
        )}
        {isProfessional && (
          <Link
            href="/dashboard/professional"
            className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
          >
            ← Volver al dashboard
          </Link>
        )}
        {!isBuyer && !isSellerOnly && !isProfessional && (
          <Link
            href="/dashboard"
            className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
          >
            ← Volver al panel
          </Link>
        )}
      </div>
    </div>
  );
}

function DniDrivePanel({
  driveUrl,
  verified,
  pending,
}: {
  driveUrl: string;
  verified: boolean;
  pending: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[var(--brand-primary)]/10 bg-white p-6 shadow-md">
      <h2 className="text-lg font-semibold text-[var(--brand-primary)]">DNI</h2>
      {verified ? (
        <p className="mt-2 text-sm text-[var(--foreground)]">Tu DNI ya está verificado.</p>
      ) : pending ? (
        <p className="mt-2 text-sm text-[var(--foreground)]">
          Hemos recibido el documento. Lo verifica el equipo de Diligenz.
        </p>
      ) : (
        <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]">
          Sube el anverso y el reverso en esta carpeta. El equipo de Diligenz verifica el documento.
        </p>
      )}
      {driveUrl ? (
        <a
          href={driveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center justify-center rounded-xl bg-[var(--brand-primary)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-95"
        >
          Abrir carpeta del DNI →
        </a>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed border-[var(--brand-primary)]/25 bg-[var(--brand-bg)]/60 px-4 py-5 text-sm text-[var(--foreground)]">
          El enlace aparecerá cuando tu gestor o el equipo de Diligenz lo haya añadido.
        </p>
      )}
    </div>
  );
}

function CheckRow({
  ok,
  pending,
  label,
  href,
  note,
}: {
  ok: boolean;
  pending?: boolean;
  label: string;
  href?: string;
  note?: string;
}) {
  return (
    <li className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2.5">
        <ProfileCheckIndicator state={ok ? "done" : pending ? "pending" : "todo"} />
        <span>{label}</span>
      </span>
      {!ok && href ? (
        <Link
          href={href}
          className="text-xs font-semibold text-[var(--brand-primary)] hover:underline shrink-0"
        >
          Completar
        </Link>
      ) : !ok && note ? (
        <span className="shrink-0 text-xs font-medium text-amber-800">{note}</span>
      ) : null}
    </li>
  );
}
