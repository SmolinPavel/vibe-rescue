type LifebuoyProps = {
  className?: string;
  /** Colour of the four bands. The ring itself uses the current text colour. */
  bandClassName?: string;
};

export function Lifebuoy({
  className,
  bandClassName = "stroke-white",
}: LifebuoyProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <circle cx="24" cy="24" r="17" stroke="currentColor" strokeWidth="12" />
      <circle
        cx="24"
        cy="24"
        r="17"
        strokeWidth="12"
        pathLength="100"
        strokeDasharray="9 16"
        strokeDashoffset="-8"
        className={bandClassName}
      />
    </svg>
  );
}
