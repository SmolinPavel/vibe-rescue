type IconProps = { className?: string };

/** Outline of a review marker: a circle with one tighter corner. */
const MARKER_PATH =
  "M16 0a16 16 0 1 1 0 32H2.5A2.5 2.5 0 0 1 0 29.5V16A16 16 0 0 1 16 0Z";

/** The bare marker shape, used as a bullet for a reported problem. */
export function MarkerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d={MARKER_PATH} fill="currentColor" />
    </svg>
  );
}

type BrandMarkProps = IconProps & { size?: number };

/** The brand mark: a review marker that has been resolved. Matches app/icon.svg. */
export function BrandMark({ className, size }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d={MARKER_PATH} fill="#F5CF65" />
      <path
        d="m9 16.5 5 5 9.5-10"
        stroke="#142E32"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Line icons share one 20px grid and stroke. */
function LineIcon({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="m4 10.5 4 4 8-9" />
    </LineIcon>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M10 4v12M4 10h12" />
    </LineIcon>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M4 10h12M11 5l5 5-5 5" />
    </LineIcon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M3 7h14M3 13h14" />
    </LineIcon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M5 5l10 10M15 5 5 15" />
    </LineIcon>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <rect x="4" y="9" width="12" height="8" rx="1.5" />
      <path d="M7 9V6a3 3 0 0 1 6 0v3" />
    </LineIcon>
  );
}
