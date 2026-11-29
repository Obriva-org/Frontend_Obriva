import type { Metadata } from "next";
import { ConstructionDrawing } from "@/components/not-found/ConstructionDrawing";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

/*
 * A raiz app/not-found.tsx trata todos os URLs sem rota. Fica fora do grupo
 * (public) e, de propósito, sem cabeçalho nem rodapé: é uma página isolada,
 * que ocupa o ecrã inteiro e leva o visitante de volta pelos botões.
 */
export default function NotFound() {
  return (
    <main className="bg-drawing-grid flex min-h-dvh items-center">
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
            endereço ou volte ao início.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/" size="lg">
              Voltar ao início
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Comunicar o problema
            </ButtonLink>
          </div>
        </div>

        <ConstructionDrawing />
      </Container>
    </main>
  );
}
