import { forwardRef, type ReactNode } from "react";
import type { LucideIcon, LucideProps } from "lucide-react";

function createSectorIcon(displayName: string, render: ReactNode): LucideIcon {
  const Icon = forwardRef<SVGSVGElement, LucideProps>(function SectorMark(
    { className, size = 24, strokeWidth = 1.35, color = "currentColor", ...props },
    ref
  ) {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth ?? 1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden
        {...props}
      >
        {render}
      </svg>
    );
  });
  Icon.displayName = displayName;
  return Icon as unknown as LucideIcon;
}

/** Cápsula partida y cruz en círculo, solapada arriba a la derecha. */
export const PharmacyCapsule = createSectorIcon(
  "PharmacyCapsule",
  <>
    <path d="M6.15 12.2h7.1a3.05 3.05 0 0 1 0 6.1h-7.1a3.05 3.05 0 0 1 0-6.1Z" />
    <path d="M9.7 12.2v6.1" />
    <path
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      d="M17.35 7.45a2.7 2.7 0 1 0 .02 0Z M16.9 9.05h.9v.7h.75v.9h-.75v.7h-.9v-.7h-.75v-.9h.75Z"
    />
  </>
);

/** Maletín cerrado: cuerpo entero, asa apoyada encima y cruz en el centro. */
export const MedicalBag = createSectorIcon(
  "MedicalBag",
  <>
    <rect x="2.7" y="10.35" width="18.6" height="9.7" rx="1.9" />
    <path d="M8.75 10.35v-2.2a3.25 3.25 0 0 1 6.5 0v2.2" />
    <path d="M12 13.2v4.2M9.9 15.3h4.2" />
  </>
);

/** Ventana de producto con tres puntos y cursor en la esquina. */
export const BrowserCursor = createSectorIcon(
  "BrowserCursor",
  <>
    <rect x="3.2" y="4.6" width="13.2" height="10.8" rx="2" />
    <path d="M3.2 8h13.2" />
    <circle cx="5.5" cy="6.3" r="0.52" fill="currentColor" stroke="none" />
    <circle cx="7.25" cy="6.3" r="0.52" fill="currentColor" stroke="none" />
    <circle cx="9" cy="6.3" r="0.52" fill="currentColor" stroke="none" />
    <path
      fill="currentColor"
      stroke="none"
      d="M13.7 11.1v6.5l1.7-2.15 2.05 2.7.95-.75-2.05-2.7 2.15-.35Z"
    />
  </>
);

/** Tenedor de cuatro púas sobre el plato. */
export const PlateFork = createSectorIcon(
  "PlateFork",
  <>
    <circle cx="12" cy="14.3" r="5.55" />
    <circle cx="12" cy="14.5" r="3.55" />
    <rect x="8.55" y="3.4" width="1.15" height="4.15" rx="0.57" fill="currentColor" stroke="none" />
    <rect x="10.4" y="3.4" width="1.15" height="4.15" rx="0.57" fill="currentColor" stroke="none" />
    <rect x="12.25" y="3.4" width="1.15" height="4.15" rx="0.57" fill="currentColor" stroke="none" />
    <rect x="14.1" y="3.4" width="1.15" height="4.15" rx="0.57" fill="currentColor" stroke="none" />
    <rect x="8.55" y="7.05" width="6.7" height="1.4" rx="0.65" fill="currentColor" stroke="none" />
    <rect x="11.15" y="8.15" width="1.7" height="7.15" rx="0.85" fill="currentColor" stroke="none" />
  </>
);

/** Cinta con rodillos, paquete en cuadrícula y marcas de movimiento. */
export const ConveyorPackage = createSectorIcon(
  "ConveyorPackage",
  <>
    <rect x="2.8" y="15.15" width="18.4" height="4.7" rx="2.35" />
    <rect x="8.7" y="6.15" width="7.1" height="8.15" rx="1.25" />
    <path d="M8.7 10.2h7.1M12.25 6.15v8.15" />
    <path d="M5.55 7.55 6.85 8.45M5.25 9.65 6.7 10.5" />
    <circle cx="5.9" cy="17.5" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="18.1" cy="17.5" r="1.15" fill="currentColor" stroke="none" />
  </>
);

/** Muro de ladrillo y grúa con gancho. */
export const ConstructionMark = createSectorIcon(
  "ConstructionMark",
  <>
    <rect x="2.4" y="12.8" width="12.2" height="7.5" rx="1.4" />
    <path d="M2.4 16.55h12.2" />
    <path d="M5.45 12.8v3.75M8.5 12.8v3.75M11.55 12.8v3.75" />
    <path d="M3.95 16.55v3.75M7 16.55v3.75M10.05 16.55v3.75M13.1 16.55v3.75" />
    <path d="M14.6 12.8V5.1" />
    <path d="M11.3 5.1h7" />
    <path d="M11.3 5.1v1.15" />
    <path d="M18.3 5.1v3.15" />
  </>
);

/** Contrato con tres líneas y bolígrafo en diagonal. */
export const ContractPen = createSectorIcon(
  "ContractPen",
  <>
    <rect x="6.4" y="3.6" width="9.4" height="13" rx="1.65" />
    <path d="M8.3 6.7h5.7M8.3 9h5.7M8.3 11.3h3.6" />
    <path d="M4.8 19.2 17.15 5.15" />
    <circle cx="17.15" cy="5.15" r="1.35" fill="currentColor" stroke="none" />
  </>
);

/** Birrete macizo, con ojal y borla. */
export const GradCap = createSectorIcon(
  "GradCap",
  <>
    <path
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      d="M2.1 9.8 12 4.5 21.9 9.8 12 15.1Z M12 8.55a1.12 1.12 0 1 0 .02 0Z"
    />
    <path
      fill="currentColor"
      stroke="none"
      d="M17.55 11.35h1.15v3.15c.55.15 1.35 1.05 1.15 2.15-.22 1.2-1.7 1.45-2.15.25-.3-.8-.15-1.7.05-2.25V11.35Z"
    />
  </>
);
