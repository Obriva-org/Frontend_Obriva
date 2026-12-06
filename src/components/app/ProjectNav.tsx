"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { projectNav } from "@/config/navigation";
import { cn } from "@/lib/utils/cn";

/*
 * Menu da obra. Na coluna lateral em ecrãs grandes; em ecrãs pequenos, uma
 * lista que quebra linha (nunca desloca para o lado). Os itens cujo endpoint
 * ainda não existe na API aparecem sem link, marcados "em breve".
 */
export function ProjectNav() {
  const { id } = useParams<{ id: string }>();
  const pathname = usePathname();
  const base = `/projects/${id}`;

  return (
    <nav aria-label="Menu da obra">
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-col lg:gap-0 lg:border lg:border-border-strong lg:bg-surface">
        {projectNav.map((item) => {
          const href = item.segment ? `${base}/${item.segment}` : base;
          const active = pathname === href;
          const itemClass =
            "flex h-full flex-col items-start justify-center gap-0.5 border px-3 py-2 text-base lg:border-0 lg:px-4 lg:py-2.5";

          return (
            <li key={item.label} className="lg:border-b lg:border-border lg:last:border-b-0">
              {item.available ? (
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    itemClass,
                    "font-semibold transition-colors",
                    active
                      ? "border-brand-navy bg-brand-navy text-white lg:border-l-4 lg:border-l-brand-gold"
                      : "border-border-strong bg-surface text-brand-navy hover:bg-sheet-header",
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-disabled="true" className={cn(itemClass, "border-border bg-surface/60 text-text-secondary")}>
                  {item.label}
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.12em]">em breve</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
