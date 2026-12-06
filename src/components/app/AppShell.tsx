"use client";

import { LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { useSession } from "@/components/app/SessionProvider";
import { Logo } from "@/components/layout/Logo";
import { appNav } from "@/config/navigation";
import { cn } from "@/lib/utils/cn";

/*
 * Moldura da área autenticada: barra azul-marinho com o logótipo, o menu
 * principal e a conta (nome de GET /auth/me e "Terminar sessão").
 * Pensada para caber em 320 px sem deslocamento lateral.
 */
export function AppShell({ children }: { children: ReactNode }) {
  const { user, logout } = useSession();
  const fullName = `${user.first_name} ${user.last_name}`;
  const initials = `${user.first_name[0] ?? ""}${user.last_name[0] ?? ""}`.toUpperCase();

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-surface focus:px-4 focus:py-2"
      >
        Saltar para o conteúdo
      </a>

      <header className="bg-brand-navy text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:gap-6 sm:px-6 lg:px-8">
          <Logo href="/projects" />

          <nav aria-label="Principal" className="flex items-center gap-1">
            {appNav.map((item) => (
              <Suspense key={item.href} fallback={<NavLink href={item.href} label={item.label} active={false} />}>
                <ActiveNavLink href={item.href} label={item.label} />
              </Suspense>
            ))}
          </nav>

          <div className="ml-auto flex min-w-0 items-center gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                aria-hidden
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/30 font-serif text-sm font-semibold text-brand-gold"
              >
                {initials}
              </span>
              <div className="hidden min-w-0 leading-tight md:block">
                <p className="truncate text-sm font-semibold">{fullName}</p>
                <p className="truncate text-xs text-white/65">{user.email}</p>
              </div>
              <span className="sr-only md:hidden">Sessão de {fullName}</span>
            </div>
            <button
              type="button"
              onClick={logout}
              title="Terminar sessão"
              className="inline-flex h-10 shrink-0 items-center gap-2 border border-white/30 px-3 text-sm font-semibold transition-colors hover:border-white hover:bg-white/10"
            >
              <LogOut className="h-4 w-4" aria-hidden />
              <span className="sr-only sm:not-sr-only">Terminar sessão</span>
            </button>
          </div>
        </div>
      </header>

      <main id="conteudo" className="flex-1">
        {children}
      </main>
    </div>
  );
}

function ActiveNavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  return <NavLink href={href} label={label} active={pathname === href || pathname.startsWith(`${href}/`)} />;
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "border-b-2 px-2 py-1.5 text-base font-semibold transition-colors",
        active ? "border-brand-gold text-white" : "border-transparent text-white/75 hover:text-white",
      )}
    >
      {label}
    </Link>
  );
}
