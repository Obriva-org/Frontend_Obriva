import type { Metadata } from "next";
import { AppShell } from "@/components/app/AppShell";
import { SessionProvider } from "@/components/app/SessionProvider";

/*
 * Área autenticada. Nada daqui é mostrado antes de o SessionProvider
 * confirmar a sessão com GET /auth/me.
 */

// A sessão só se confirma no browser (tokens no localStorage): até lá o
// SessionProvider mostra "A verificar a sessão…" e não desenha as páginas.
// Por isso a validação de navegação instantânea não se aplica a esta área.
export const instant = false;

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <SessionProvider>
      <AppShell>{children}</AppShell>
    </SessionProvider>
  );
}
