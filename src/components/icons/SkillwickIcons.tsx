import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

/** Custom geometric Skillwick flame-spark mark */
export function WickSparkIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M13 3L8.5 12H14L10.5 21L17.5 11H12L13 3Z" />
      <circle cx="5.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="19" cy="17.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Custom stacked skill-pack modules icon */
export function SkillGridIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <rect x="13" y="3" width="8" height="8" rx="2" />
      <rect x="3" y="13" width="8" height="8" rx="2" />
      <path d="M17 14V20M14 17H20" />
    </svg>
  );
}

/** Custom tuning stylus / prompt refinement icon */
export function SculptWandIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M4 20L15 9" />
      <path d="M13 7L17 11" />
      <path d="M16.5 4.5L19.5 7.5" />
      <path d="M7 5V8M5.5 6.5H8.5" />
      <path d="M18 14V17M16.5 15.5H19.5" />
    </svg>
  );
}

/** Custom verified safety shield icon */
export function ShieldBadgeIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 3L19 6V11.5C19 16.2 15.9 19.8 12 21C8.1 19.8 5 16.2 5 11.5V6L12 3Z" />
      <path d="M9.2 12.2L11.2 14.2L15.2 10" />
    </svg>
  );
}

/** Custom archive bundle icon */
export function PackZipIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M5 5.5C5 4.67 5.67 4 6.5 4H14.5L19 8.5V18.5C19 19.33 18.33 20 17.5 20H6.5C5.67 20 5 19.33 5 18.5V5.5Z" />
      <path d="M14 4V9H19" />
      <path d="M10 11H12M10 14H12M10 17H14" />
    </svg>
  );
}

/** Custom quality rubric dial icon */
export function DialGaugeIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M4.5 16.5A8.5 8.5 0 1 1 19.5 16.5" />
      <path d="M12 14L16 9.5" />
      <circle cx="12" cy="14" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Custom directional arrow icon */
export function ArrowFwdIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M5 12H18.5" />
      <path d="M13 6.5L18.5 12L13 17.5" />
    </svg>
  );
}

/** Custom crisp check mark icon */
export function CheckMarkIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M5 12.5L9.5 17L19 7.5" />
    </svg>
  );
}

/** Custom dual-sheet clipboard copy icon */
export function CopySheetIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4.5C3.67 15 3 14.33 3 13.5V4.5C3 3.67 3.67 3 4.5 3H13.5C14.33 3 15 3.67 15 4.5V5" />
    </svg>
  );
}

/** Custom chevron toggle icon */
export function ChevronToggleIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M6.5 9.5L12 15L17.5 9.5" />
    </svg>
  );
}

/** Custom architectural vault lock icon */
export function VaultLockIcon({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V7.5A4 4 0 0 1 16 7.5V10.5" />
      <circle cx="12" cy="15.5" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Custom asymmetric hamburger bars icon */
export function MenuBarsIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M4 7H20" />
      <path d="M4 12H15.5" />
      <path d="M4 17H20" />
    </svg>
  );
}

/** Custom close cross icon */
export function CloseCrossIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M6 6L18 18M18 6L6 18" />
    </svg>
  );
}

export function BookmarkTabIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <path d="M6.5 4H17.5C18.05 4 18.5 4.45 18.5 5V20L12 16L5.5 20V5C5.5 4.45 5.95 4 6.5 4Z" />
    </svg>
  );
}

export function GuideBookIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <path d="M4.5 5.5C4.5 4.67 5.17 4 6 4H12V19.5H6C5.17 19.5 4.5 18.83 4.5 18V5.5Z" />
      <path d="M19.5 5.5C19.5 4.67 18.83 4 18 4H12V19.5H18C18.83 19.5 19.5 18.83 19.5 18V5.5Z" />
    </svg>
  );
}

export function HubGridIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <rect x="3.5" y="3.5" width="7.5" height="9" rx="1.5" />
      <rect x="13" y="3.5" width="7.5" height="5.5" rx="1.5" />
      <rect x="13" y="11" width="7.5" height="9.5" rx="1.5" />
      <rect x="3.5" y="14.5" width="7.5" height="6" rx="1.5" />
    </svg>
  );
}

export function CoinTagIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V16.5M14.5 9.5C14.5 8.67 13.38 8 12 8C10.62 8 9.5 8.67 9.5 9.5C9.5 10.33 10.62 11 12 11C13.38 11 14.5 11.67 14.5 12.5C14.5 13.33 13.38 14 12 14C10.62 14 9.5 13.33 9.5 12.5" />
    </svg>
  );
}

export function GearCogIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5V5.5M12 18.5V20.5M5.5 12H3.5M20.5 12H18.5M6.3 6.3L7.7 7.7M16.3 16.3L17.7 17.7M17.7 6.3L16.3 7.7M7.7 16.3L6.3 17.7" />
    </svg>
  );
}

export function UserBadgeIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5.5 19.5C6.5 16.2 9 14.5 12 14.5C15 14.5 17.5 16.2 18.5 19.5" />
    </svg>
  );
}

export function ExitDoorIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <path d="M9.5 4.5H5.5C4.95 4.5 4.5 4.95 4.5 5.5V18.5C4.5 19.05 4.95 19.5 5.5 19.5H9.5" />
      <path d="M10.5 12H19.5M16 8.5L19.5 12L16 15.5" />
    </svg>
  );
}

export function PauseBarsIcon({ className = "h-3 w-3", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true" className={className} {...props}>
      <path d="M8.5 5.5V18.5M15.5 5.5V18.5" />
    </svg>
  );
}

export function PlayTriIcon({ className = "h-3 w-3", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <path d="M7.5 5.5L18 12L7.5 18.5V5.5Z" />
    </svg>
  );
}

export function ClockRingIcon({ className = "h-3.5 w-3.5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12L15 14" />
    </svg>
  );
}

export function InfoCircleIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className={className} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11.5V16.5" />
      <circle cx="12" cy="8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function RepoBranchIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <circle cx="7" cy="6" r="2.25" />
      <circle cx="17" cy="8.5" r="2.25" />
      <circle cx="7" cy="18" r="2.25" />
      <path d="M7 8.5V15.5M17 11C17 14 14 15.5 7 15.5" />
    </svg>
  );
}
