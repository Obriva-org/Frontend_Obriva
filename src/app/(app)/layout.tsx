import type { Metadata } from "next";
import { AppShell } from "@/components/app/AppShell";
import { SessionProvider } from "@/components/app/SessionProvider";

// As páginas só se desenham depois de o SessionProvider confirmar a sessão no
// browser: a validação de navegação instantânea não se aplica a esta área.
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
