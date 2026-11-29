import Link from "next/link";
import { Container } from "@/components/ui/Container";

/*
 * Cabeçalho das páginas internas (Sobre, Contacto): o mesmo papel quadriculado
 * do hero, numa versão mais baixa, com o caminho da página como numa legenda.
 */
export function PageHeader({
  crumb,
  title,
  intro,
}: {
  crumb: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="bg-drawing-grid border-b border-border">
      <Container className="py-14 sm:py-20">
        <nav aria-label="Caminho" className="text-sm font-semibold uppercase tracking-[0.14em] text-text-secondary">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="underline-offset-4 hover:text-brand-navy hover:underline">
                Início
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-brand-navy">
              {crumb}
            </li>
          </ol>
        </nav>
        <h1 className="mt-6 max-w-3xl text-balance font-serif text-4xl font-semibold leading-[1.1] text-brand-navy sm:text-[3.2rem]">
          {title}
        </h1>
        <div aria-hidden className="mt-6 h-0.5 w-16 bg-brand-gold" />
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-text-secondary">
          {intro}
        </p>
      </Container>
    </section>
  );
}
