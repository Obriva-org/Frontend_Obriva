import { cn } from "@/lib/utils/cn";

type Props = {
  /** Número da secção, como num relatório: "02". */
  number?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  tone = "light",
}: Props) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "grid gap-4 border-t pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-12",
        dark ? "border-white/25" : "border-brand-navy",
      )}
    >
      <div>
        {(number || eyebrow) && (
          <p
            className={cn(
              "text-sm font-semibold uppercase tracking-[0.12em]",
              dark ? "text-brand-gold" : "text-text-secondary",
            )}
          >
            {number && <span className="tabular-nums">{number}</span>}
            {number && eyebrow && <span aria-hidden> — </span>}
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            "mt-3 text-balance font-serif text-3xl font-semibold leading-tight sm:text-[2.4rem]",
            dark ? "text-white" : "text-brand-navy",
          )}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p
          className={cn(
            "max-w-xl self-end text-pretty text-lg leading-relaxed",
            dark ? "text-white/75" : "text-text-secondary",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
