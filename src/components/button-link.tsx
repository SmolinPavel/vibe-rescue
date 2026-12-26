type ButtonLinkProps = {
  href: string;
  tone?: "ink" | "butter";
  className?: string;
  children: React.ReactNode;
};

const tones = {
  ink: "bg-ink text-white hover:bg-ink-soft",
  butter: "bg-butter text-ink hover:bg-butter-light",
};

export function ButtonLink({
  href,
  tone = "ink",
  className = "",
  children,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-lg px-5 py-3 text-center font-semibold leading-tight transition-colors ${tones[tone]} ${className}`}
    >
      {children}
    </a>
  );
}
