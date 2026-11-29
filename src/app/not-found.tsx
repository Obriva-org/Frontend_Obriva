import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ConstructionDrawing } from "@/components/not-found/ConstructionDrawing";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

/** Índice de folhas: as páginas que existem, como no índice de um projecto. */
const sheets = [
  { n: "01", label: "Início", href: "/" },
  { n: "02", label: "Funcionalidades", href: "/#funcionalidades" },
  { n: "03", label: "Perguntas frequentes", href: "/#faq" },
  { n: "04", label: "Sobre o Obriva", href: "/about" },
  { n: "05", label: "Contacto", href: "/contact" },
];

/*
 * A raiz app/not-found.tsx trata todos os URLs sem rota. Fica fora do grupo
 * (public), por isso inclui aqui o cabeçalho e o rodapé.
 */
export default function NotFound() {
  return (
    <>
      <Header />
      <main className="bg-drawing-grid border-b border-border">
        <Container className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-text-secondary">
              <span aria-hidden className="h-px w-8 bg-brand-navy/50" />
              Erro 404 · Folha não encontrada
            </p>

            <h1 className="mt-6 text-balance font-serif text-4xl font-semibold leading-[1.1] text-brand-navy sm:text-[3.2rem]">
              Esta página não consta do{" "}
              <em className="font-normal italic text-brand-gold-hover">projecto.</em>
            </h1>

            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-text-secondary">
              O endereço pode ter mudado ou a página foi retirada. Verifique o
              endereço ou escolha uma das folhas do índice abaixo.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/" size="lg">
                Voltar ao início
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline" size="lg">
                Comunicar o problema
              </ButtonLink>
            </div>

            <nav aria-labelledby="indice-folhas" className="mt-12 max-w-md">
              <h2
                id="indice-folhas"
                className="border-b-2 border-brand-navy pb-2 text-sm font-semibold uppercase tracking-[0.14em] text-brand-navy"
              >
                Índice de folhas
              </h2>
              <ol className="divide-y divide-border">
                {sheets.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="group flex items-baseline gap-4 py-2.5 text-base text-text-primary transition-colors hover:text-brand-navy"
                    >
                      <span className="w-7 shrink-0 text-sm font-semibold tabular-nums text-text-secondary">
                        {s.n}
                      </span>
                      <span className="group-hover:underline group-hover:underline-offset-4">{s.label}</span>
                      <span
                        aria-hidden
                        className="mx-1 flex-1 translate-y-[-0.2em] border-b border-dotted border-border-strong"
                      />
                      <span aria-hidden className="text-sm text-text-secondary transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <ConstructionDrawing />
        </Container>
      </main>
      <Footer />
    </>
  );
}
