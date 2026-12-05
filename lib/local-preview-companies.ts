import type { CompanyMock } from "@/lib/mock-companies";

/**
 * Empresas ficticias para ver las tarjetas en local cuando la base de datos
 * no está disponible. No se usan en producción.
 */
export const LOCAL_PREVIEW_COMPANIES: CompanyMock[] = [
  {
    id: "local-preview-farma",
    name: "Farmacia",
    sector: "farma",
    location: "comunidad-valenciana",
    revenue: "3200000",
    ebitda: "660000",
    employees: 13,
    reference: "DIL-9001",
    yearsOperating: 18,
    description:
      "Oficina de farmacia de gran volumen en una localización turística de primer nivel de la Costa Valenciana, con una trayectoria de crecimiento sostenido.",
  },
  {
    id: "local-preview-industria",
    name: "Tableros curvados",
    sector: "industria-manufactura",
    location: "comunidad-valenciana",
    revenue: "4500000",
    ebitda: "520000",
    employees: 20,
    reference: "DIL-9002",
    yearsOperating: 32,
    description:
      "Empresa industrial especializada en tableros curvados y chapas de madera, fundada en 1992 y consolidada en la provincia de Valencia.",
  },
  {
    id: "local-preview-construccion",
    name: "Impermeabilizaciones",
    sector: "construccion-infraestructuras",
    location: "comunidad-valenciana",
    revenue: "3000000",
    ebitda: "400000",
    employees: 10,
    reference: "DIL-9003",
    yearsOperating: 15,
    description:
      "Empresa especializada en impermeabilización y rehabilitación de la construcción, con más de 15 años de trayectoria y sede en la Comunidad Valenciana.",
  },
  {
    id: "local-preview-b2b",
    name: "Consultoría de operaciones",
    sector: "servicios-profesionales-b2b",
    location: "madrid",
    revenue: "980000",
    ebitda: "210000",
    employees: 8,
    reference: "DIL-9004",
    yearsOperating: 9,
    description:
      "Despacho de consultoría de operaciones para pymes industriales. Contratos recurrentes y un equipo senior estable en Madrid.",
  },
  {
    id: "local-preview-tech",
    name: "Software de almacén",
    sector: "tecnologia-software-saas",
    location: "cataluna",
    revenue: "1600000",
    ebitda: "340000",
    employees: 14,
    reference: "DIL-9005",
    yearsOperating: 6,
    description:
      "Software de gestión de almacén para distribuidores. Ingresos recurrentes, baja rotación de clientes y equipo de producto en Barcelona.",
  },
  {
    id: "local-preview-salud",
    name: "Clínica dental",
    sector: "salud-bienestar",
    location: "galicia",
    revenue: "890000",
    ebitda: "175000",
    employees: 7,
    reference: "DIL-9006",
    yearsOperating: 11,
    description:
      "Clínica dental de barrio con cartera de pacientes fidelizada, equipamiento renovado y un equipo médico estable en A Coruña.",
  },
  {
    id: "local-preview-hosteleria",
    name: "Cocina de mercado",
    sector: "hosteleria-restauracion",
    location: "andalucia",
    revenue: "1250000",
    ebitda: "180000",
    employees: 22,
    reference: "DIL-9007",
    yearsOperating: 8,
    description:
      "Dos restaurantes de cocina de mercado en Sevilla, con localización consolidada, ticket medio estable y equipo de sala propio.",
  },
  {
    id: "local-preview-educacion",
    name: "Academia de oficios",
    sector: "educacion-formacion",
    location: "pais-vasco",
    revenue: "640000",
    ebitda: "120000",
    employees: 9,
    reference: "DIL-9008",
    yearsOperating: 13,
    description:
      "Centro de formación profesional para oficios técnicos. Grupos recurrentes de empresas y una sede propia en Bilbao.",
  },
];

export function findLocalPreviewCompany(id: string): CompanyMock | null {
  return LOCAL_PREVIEW_COMPANIES.find((company) => company.id === id) ?? null;
}
