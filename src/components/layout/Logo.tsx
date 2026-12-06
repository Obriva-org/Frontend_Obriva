import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo({
  className,
  tone = "light",
  href = "/",
}: {
  className?: string;
  /** Destino do link; na área autenticada é a lista de obras. */
  href?: string;
  /** "light" para fundos escuros (padrão), "dark" para fundos claros. */
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2.5 ${className ?? ""}`}
      aria-label={href === "/" ? `${siteConfig.name} — página inicial` : siteConfig.name}
    >
      {/*
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-gold text-brand-navy">
        <HardHat className="h-5 w-5" aria-hidden />
        logo
      </span>
      */}
      <span
        className={`font-serif text-xl font-semibold ${tone === "dark" ? "text-brand-navy" : "text-white"}`}
      >
        Obr<span className={tone === "dark" ? "text-brand-gold-hover" : "text-brand-gold"}>iva</span>
      </span>
    </Link>
  );
}