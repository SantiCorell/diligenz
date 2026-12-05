import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Layers,
  Leaf,
  MonitorSmartphone,
  Plane,
  ShoppingBag,
  Truck,
  Wheat,
} from "lucide-react";
import { PharmacyCross } from "@/components/icons/PharmacyCross";
import {
  BrowserCursor,
  ConstructionMark,
  ContractPen,
  ConveyorPackage,
  GradCap,
  MedicalBag,
  PlateFork,
} from "@/components/icons/sector-marks";
import {
  LEGACY_SECTOR_OPTIONS,
  PRIMARY_SECTOR_OPTIONS,
  VALUATION_SECTOR_OPTIONS,
  sectorLabel,
} from "@/lib/valuation-sectors";
import { getSectorIconPreset } from "@/lib/sector-icon-presets";
import {
  DEFAULT_SECTOR_COLOR_KEY,
  getSectorColorPreset,
} from "@/lib/sector-color-presets";

type CustomSectorVisual = {
  label: string;
  shortLabel: string;
  iconKey: string;
  colorKey: string;
};

let customSectorVisuals: Record<string, CustomSectorVisual> = {};

export function setCustomSectorVisuals(map: Record<string, CustomSectorVisual>) {
  customSectorVisuals = map;
}

export type SectorVisualStyle = {
  icon: LucideIcon;
  label: string;
  shortLabel: string;
  accent: string;
  iconBgClass: string;
  tagClass: string;
  /** @deprecated Usar iconBgClass — mantenido para estilos inline legacy */
  iconBg: string;
  /** @deprecated Usar iconBgClass — mantenido para estilos inline legacy */
  iconColor: string;
  surface: string;
};

export type HomepageFeaturedSector = {
  slug: string;
  name: string;
  description: string;
};

type SectorStyleBase = {
  icon: LucideIcon;
  accent: string;
  iconBgClass: string;
  tagClass: string;
};

type SectorKey =
  | "tecnologia-software-saas"
  | "hosteleria-restauracion"
  | "retail-comercio"
  | "industria-manufactura"
  | "servicios-profesionales-b2b"
  | "salud-bienestar"
  | "farma"
  | "educacion-formacion"
  | "logistica-transporte"
  | "inmobiliario-proptech"
  | "medios-contenidos-ecommerce"
  | "agrifood-agronegocio"
  | "energia-sostenibilidad"
  | "turismo-ocio"
  | "construccion-infraestructuras"
  | "otro-abierto";

const SHORT_LABELS: Record<SectorKey, string> = {
  "tecnologia-software-saas": "Tecnología",
  "hosteleria-restauracion": "Hostelería",
  "retail-comercio": "Consumo",
  "industria-manufactura": "Industria",
  "servicios-profesionales-b2b": "Servicios B2B",
  "salud-bienestar": "Salud",
  farma: "Farma",
  "educacion-formacion": "Educación",
  "logistica-transporte": "Logística",
  "inmobiliario-proptech": "Inmobiliario",
  "medios-contenidos-ecommerce": "E-commerce",
  "agrifood-agronegocio": "Alimentación",
  "energia-sostenibilidad": "Energía",
  "turismo-ocio": "Turismo",
  "construccion-infraestructuras": "Construcción",
  "otro-abierto": "Otros",
};

const SURFACE = "#ffffff";

const SECTOR_STYLES: Record<SectorKey, SectorStyleBase> = {
  "tecnologia-software-saas": {
    icon: BrowserCursor,
    accent: "#9146FF",
    iconBgClass: "bg-[#F1ECFF] text-[#9146FF]",
    tagClass: "bg-[#F1ECFF] text-[#9146FF]",
  },
  "hosteleria-restauracion": {
    icon: PlateFork,
    accent: "#A8482E",
    iconBgClass: "bg-[#FBEAE3] text-[#A8482E]",
    tagClass: "bg-[#FBEAE3] text-[#A8482E]",
  },
  "retail-comercio": {
    icon: ShoppingBag,
    accent: "#d97706",
    iconBgClass: "bg-amber-100 text-amber-600",
    tagClass: "bg-amber-50 text-amber-700",
  },
  "industria-manufactura": {
    icon: ConveyorPackage,
    accent: "#4A6274",
    iconBgClass: "bg-[#E9EFF2] text-[#4A6274]",
    tagClass: "bg-[#E9EFF2] text-[#4A6274]",
  },
  "servicios-profesionales-b2b": {
    icon: ContractPen,
    accent: "#8A6B1E",
    iconBgClass: "bg-[#FFF6D9] text-[#8A6B1E]",
    tagClass: "bg-[#FFF6D9] text-[#8A6B1E]",
  },
  "salud-bienestar": {
    icon: MedicalBag,
    accent: "#15767A",
    iconBgClass: "bg-[#DFF2F1] text-[#15767A]",
    tagClass: "bg-[#DFF2F1] text-[#15767A]",
  },
  farma: {
    icon: PharmacyCross,
    accent: "#1F8A4C",
    iconBgClass: "bg-[#E3F7EA] text-[#1F8A4C]",
    tagClass: "bg-[#E3F7EA] text-[#1F8A4C]",
  },
  "educacion-formacion": {
    icon: GradCap,
    accent: "#5C7A34",
    iconBgClass: "bg-[#F3F9E6] text-[#5C7A34]",
    tagClass: "bg-[#F3F9E6] text-[#5C7A34]",
  },
  "logistica-transporte": {
    icon: Truck,
    accent: "#78716c",
    iconBgClass: "bg-stone-100 text-stone-600",
    tagClass: "bg-stone-50 text-stone-700",
  },
  "inmobiliario-proptech": {
    icon: Building2,
    accent: "#71717a",
    iconBgClass: "bg-zinc-100 text-zinc-600",
    tagClass: "bg-zinc-50 text-zinc-700",
  },
  "medios-contenidos-ecommerce": {
    icon: MonitorSmartphone,
    accent: "#9333ea",
    iconBgClass: "bg-purple-100 text-purple-600",
    tagClass: "bg-purple-50 text-purple-700",
  },
  "agrifood-agronegocio": {
    icon: Wheat,
    accent: "#65a30d",
    iconBgClass: "bg-lime-100 text-lime-700",
    tagClass: "bg-lime-50 text-lime-800",
  },
  "energia-sostenibilidad": {
    icon: Leaf,
    accent: "#059669",
    iconBgClass: "bg-emerald-100 text-emerald-600",
    tagClass: "bg-emerald-50 text-emerald-700",
  },
  "turismo-ocio": {
    icon: Plane,
    accent: "#0284c7",
    iconBgClass: "bg-sky-100 text-sky-600",
    tagClass: "bg-sky-50 text-sky-700",
  },
  "construccion-infraestructuras": {
    icon: ConstructionMark,
    accent: "#8A6B1E",
    iconBgClass: "bg-[#F2DFA3] text-[#8A6B1E]",
    tagClass: "bg-[#F2DFA3] text-[#8A6B1E]",
  },
  "otro-abierto": {
    icon: Layers,
    accent: "#7c3aed",
    iconBgClass: "bg-violet-100 text-violet-600",
    tagClass: "bg-violet-50 text-violet-700",
  },
};

/** Tarjetas grandes de «Por sector», en el orden en que se recorren. */
export const SHOWCASE_SECTORS: { slug: string; title: string }[] = [
  { slug: "farma", title: "Farmacia" },
  { slug: "industria-manufactura", title: "Industria" },
  { slug: "servicios-profesionales-b2b", title: "Servicios B2B" },
  { slug: "tecnologia-software-saas", title: "Tecnología" },
  { slug: "salud-bienestar", title: "Salud" },
  { slug: "hosteleria-restauracion", title: "Hostelería" },
  { slug: "construccion-infraestructuras", title: "Construcción" },
  { slug: "educacion-formacion", title: "Educación" },
];

/** Fondo de la tarjeta grande. El icono de la ficha usa el color de la guía. */
export const SHOWCASE_POSTERS: Record<string, { bg: string; blob: string; ink: string }> = {
  farma: { bg: "#E3F7EA", blob: "#C5EBD4", ink: "#1F8A4C" },
  "industria-manufactura": { bg: "#E9EFF2", blob: "#D3DEE5", ink: "#4A6274" },
  "servicios-profesionales-b2b": { bg: "#FFF6D9", blob: "#F3E7B4", ink: "#8A6B1E" },
  "tecnologia-software-saas": { bg: "#F1ECFF", blob: "#DDD0FF", ink: "#9146FF" },
  "salud-bienestar": { bg: "#DFF2F1", blob: "#C5E6E4", ink: "#15767A" },
  "hosteleria-restauracion": { bg: "#FBEAE3", blob: "#F3D4C8", ink: "#A8482E" },
  "construccion-infraestructuras": { bg: "#F2DFA3", blob: "#E8CF7C", ink: "#8A6B1E" },
  "educacion-formacion": { bg: "#F3F9E6", blob: "#E0EECB", ink: "#5C7A34" },
};

/** Cuatro sectores destacados en home — misma línea visual que CompanyCard */
export const HOMEPAGE_FEATURED_SECTORS: HomepageFeaturedSector[] = [
  {
    slug: "farma",
    name: "Farma",
    description: "Farmacias, distribución farmacéutica y laboratorios especializados.",
  },
  {
    slug: "tecnologia",
    name: "Tecnología",
    description: "SaaS, software B2B y negocios digitales escalables.",
  },
  {
    slug: "industria",
    name: "Industria",
    description: "Fabricación, logística e ingeniería especializada.",
  },
  {
    slug: "consumo",
    name: "Consumo",
    description: "Retail, marcas y e-commerce consolidados.",
  },
];

const SLUG_ALIASES: Record<string, SectorKey> = {
  tecnologia: "tecnologia-software-saas",
  salud: "salud-bienestar",
  farma: "farma",
  farmacia: "farma",
  industria: "industria-manufactura",
  consumo: "retail-comercio",
  hosteleria: "hosteleria-restauracion",
  servicios: "servicios-profesionales-b2b",
  energia: "energia-sostenibilidad",
  logistica: "logistica-transporte",
  construccion: "construccion-infraestructuras",
  alimentacion: "agrifood-agronegocio",
  otros: "otro-abierto",
};

const KEYWORD_RULES: { keywords: string[]; key: SectorKey }[] = [
  { keywords: ["tecnolog", "software", "saas", "digital", "tech"], key: "tecnologia-software-saas" },
  { keywords: ["hosteler", "restaur", "bar", "catering"], key: "hosteleria-restauracion" },
  { keywords: ["retail", "comercio", "consumo", "tienda"], key: "retail-comercio" },
  { keywords: ["industr", "manufact", "fabric"], key: "industria-manufactura" },
  { keywords: ["servicio", "b2b", "profesional", "consult"], key: "servicios-profesionales-b2b" },
  { keywords: ["salud", "bienestar", "clinic", "sanit"], key: "salud-bienestar" },
  { keywords: ["farma", "farmaceut", "pharma", "farmacia"], key: "farma" },
  { keywords: ["educac", "formacion", "academ"], key: "educacion-formacion" },
  { keywords: ["logist", "transport", "distribuc"], key: "logistica-transporte" },
  { keywords: ["inmobil", "proptech", "real estate"], key: "inmobiliario-proptech" },
  { keywords: ["ecommerce", "e-commerce", "medios", "contenido"], key: "medios-contenidos-ecommerce" },
  { keywords: ["agro", "aliment", "food"], key: "agrifood-agronegocio" },
  { keywords: ["energ", "sostenib", "renovab"], key: "energia-sostenibilidad" },
  { keywords: ["turismo", "ocio", "hotel", "viaje"], key: "turismo-ocio" },
  { keywords: ["construc", "infraestruct"], key: "construccion-infraestructuras" },
];

function normalizeKey(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

export function resolveSectorKey(rawSector: string): SectorKey {
  const normalized = normalizeKey(rawSector);
  if (!normalized) return "otro-abierto";

  if (normalized in SLUG_ALIASES) return SLUG_ALIASES[normalized]!;
  if (normalized in SECTOR_STYLES) return normalized as SectorKey;

  for (const { keywords, key } of KEYWORD_RULES) {
    if (keywords.some((kw) => normalized.includes(kw))) return key;
  }

  return "otro-abierto";
}

export function matchesPrimarySector(rawSector: string, primarySlug: string): boolean {
  if (!primarySlug) return true;
  const companyKey = resolveSectorKey(rawSector);
  const primaryKey = resolveSectorKey(primarySlug);
  if (companyKey === primaryKey) return true;
  if (primaryKey === "farma" && companyKey === "salud-bienestar") return true;
  return false;
}

/** Valores posibles en BD que corresponden a un sector principal (slug). */
export function sectorDbValuesForFilter(primarySlug: string): string[] {
  const targetKey = resolveSectorKey(primarySlug);
  const values = new Set<string>();

  values.add(targetKey);
  values.add(sectorLabel(targetKey));

  for (const opt of [...VALUATION_SECTOR_OPTIONS, ...LEGACY_SECTOR_OPTIONS, ...PRIMARY_SECTOR_OPTIONS]) {
    if (!opt.value) continue;
    if (resolveSectorKey(opt.value) === targetKey) {
      values.add(opt.value);
      values.add(opt.label.replace(" (histórico)", ""));
    }
  }

  for (const [alias, key] of Object.entries(SLUG_ALIASES)) {
    if (key === targetKey) {
      values.add(alias);
      values.add(sectorLabel(alias));
    }
  }

  if (targetKey === "farma") {
    values.add("salud-bienestar");
    values.add("Salud / Bienestar");
    values.add("salud");
    values.add("Salud");
  }

  return Array.from(values).filter(Boolean);
}

export function getSectorVisual(sector: string): SectorVisualStyle {
  const normalized = normalizeKey(sector);
  const custom = customSectorVisuals[sector] ?? customSectorVisuals[normalized];
  if (custom) {
    const iconPreset = getSectorIconPreset(custom.iconKey);
    const colorPreset =
      getSectorColorPreset(custom.colorKey) ??
      getSectorColorPreset(DEFAULT_SECTOR_COLOR_KEY);
    if (iconPreset && colorPreset) {
      return {
        icon: iconPreset.icon,
        label: custom.label,
        shortLabel: custom.shortLabel,
        accent: colorPreset.accent,
        iconBgClass: colorPreset.iconBgClass,
        tagClass: colorPreset.tagClass,
        iconBg: colorPreset.iconBgClass,
        iconColor: colorPreset.accent,
        surface: SURFACE,
      };
    }
  }

  const key = resolveSectorKey(sector);
  const style = SECTOR_STYLES[key];
  const label = sectorLabel(sector);
  const displayLabel =
    label && label !== sector
      ? label.replace(" (histórico)", "")
      : sector.trim() || "Sector no indicado";

  return {
    ...style,
    label: displayLabel,
    shortLabel: SHORT_LABELS[key],
    iconBg: style.iconBgClass,
    iconColor: style.accent,
    surface: SURFACE,
  };
}
