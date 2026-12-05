import { forwardRef } from "react";
import type { LucideIcon } from "lucide-react";

/** Misma cápsula de farmacia: pastilla partida y cruz en círculo. */
export const PharmacyCross: LucideIcon = forwardRef(
  ({ className, size = 24, strokeWidth = 1.35, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth ?? 1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...props}
    >
      <path d="M6.15 12.2h7.1a3.05 3.05 0 0 1 0 6.1h-7.1a3.05 3.05 0 0 1 0-6.1Z" />
      <path d="M9.7 12.2v6.1" />
      <path
        fill="currentColor"
        stroke="none"
        fillRule="evenodd"
        d="M17.35 7.45a2.7 2.7 0 1 0 .02 0Z M16.9 9.05h.9v.7h.75v.9h-.75v.7h-.9v-.7h-.75v-.9h.75Z"
      />
    </svg>
  )
);

PharmacyCross.displayName = "PharmacyCross";
