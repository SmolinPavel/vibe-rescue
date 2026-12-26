type ButtonLinkProps = {
  href: string;
  variant?: "navy" | "orange";
  className?: string;
  children: React.ReactNode;
};

const variants = {
  navy: "bg-hull text-white hover:bg-hull-soft",
  orange: "bg-buoy text-hull hover:bg-buoy-light",
};

export function ButtonLink({
  href,
  variant = "navy",
  className = "",
  children,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-center font-bold leading-tight transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
