import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function FinalCta() {
  return (
    <section className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-end gap-8 border-y-2 border-brand-navy py-12 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 className="text-balance font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
              Pronto para organizar a sua próxima obra?
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-text-secondary">
              Crie a conta, registe a obra e convide a equipa em poucos minutos.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/register" size="lg">
              Criar conta
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Falar connosco
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
