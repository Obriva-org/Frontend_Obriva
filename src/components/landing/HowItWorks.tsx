import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Crie a obra",
    text: "Registe a obra com código, localização e datas. Quem a cria fica como Diretor de Obra.",
  },
  {
    title: "Convide a equipa",
    text: "Convide cada pessoa por email e atribua-lhe um papel. Só quem aceita o convite tem acesso à obra.",
  },
  {
    title: "Registe e acompanhe",
    text: "Carregue documentos, preencha o diário, distribua tarefas e acompanhe as não conformidades até ao fecho.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="border-y border-border bg-surface py-14 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading number="02" eyebrow="Como funciona" title="Em três passos, a obra está organizada" />

        <ol className="mt-12 grid gap-0 md:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="border-t border-border py-6 md:border-t-0 md:border-l md:px-7 md:py-2 md:first:border-l-0 md:first:pl-0"
            >
              <p className="font-serif text-5xl font-semibold leading-none text-brand-gold-hover tabular-nums">
                {i + 1}
              </p>
              <h3 className="mt-4 text-lg font-semibold text-brand-navy">Passo {i + 1}: {step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-text-secondary">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
