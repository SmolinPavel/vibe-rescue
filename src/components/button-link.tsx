import { ArrowIcon } from "./icons";

type ButtonLinkProps = {
  href: string;
  tone?: "ink" | "butter";
  children: React.ReactNode;
};

const tones = {
  ink: "bg-ink text-white hover:bg-ink-soft",
  butter: "bg-butter text-ink hover:bg-butter-light",
};

/** The main call to action. Ink on light surfaces, butter on dark ones. */
export function ButtonLink({ href, tone = "ink", children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-lg px-6 font-medium transition-[background-color,scale] active:scale-[0.98] ${tones[tone]}`}
    >
      {children}
      <ArrowIcon className="size-4.5 transition-transform duration-300 ease-settle group-hover:translate-x-1" />
    </a>
  );
}
