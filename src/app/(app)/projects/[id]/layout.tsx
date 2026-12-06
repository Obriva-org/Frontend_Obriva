import Link from "next/link";
import { Suspense } from "react";
import { ProjectNav } from "@/components/app/ProjectNav";
import { projectNav } from "@/config/navigation";

// Só aparece depois de o SessionProvider confirmar a sessão: ver (app)/layout.tsx.
export const instant = false;

/*
 * Layout de uma obra: menu da obra à esquerda (em cima, em ecrãs pequenos) e o
 * ecrã do módulo à direita. O id vem do URL; os dados da obra chegam quando
 * GET /projects/{id} existir na API (B09).
 */
export default function ProjectLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <Link
        href="/projects"
        className="text-sm font-semibold text-text-secondary underline-offset-4 hover:text-brand-navy hover:underline"
      >
        ← Todas as obras
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside>
          {/* O id é dinâmico: o menu espera por ele dentro de Suspense. */}
          <Suspense fallback={<NavFallback />}>
            <ProjectNav />
          </Suspense>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}

function NavFallback() {
  return (
    <ul aria-hidden className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-col lg:gap-0 lg:border lg:border-border-strong lg:bg-surface">
      {projectNav.map((item) => (
        <li key={item.label} className="border border-border px-3 py-2 text-base text-text-secondary lg:border-0 lg:border-b lg:px-4 lg:py-3 lg:last:border-b-0">
          {item.label}
        </li>
      ))}
    </ul>
  );
}
