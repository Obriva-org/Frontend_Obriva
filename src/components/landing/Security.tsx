import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const points: { title: string; text: string }[] = [
  {
    title: "Acesso só a quem pertence à obra",
    text: "Cada utilizador só consulta as obras em que participa, com as permissões do seu papel.",
  },
  {
    title: "Ficheiros protegidos",
    text: "Os downloads respeitam as permissões da obra. Não há ligações públicas permanentes.",
  },
  {
    title: "Versões nunca perdidas",
    text: "Uma nova versão de um documento não apaga a anterior. Pode consultar todas.",
  },
  {
    title: "Quem fez o quê, e quando",
    text: "Ações relevantes ficam registadas com utilizador, data e hora para consulta futura.",
  },
];

export function Security() {
  return (
    <section className="bg-brand-navy py-14 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          tone="dark"
          number="04"
          eyebrow="Segurança e rastreabilidade"
          title="Informação protegida, histórico preservado"
          description="Na obra, o que foi decidido e por quem importa. O Obriva guarda isso por si."
        />

        <dl className="mt-12 grid border-t border-white/20 sm:grid-cols-2">
          {points.map(({ title, text }) => (
            <div key={title} className="border-b border-white/20 py-6 sm:odd:pr-10 sm:even:border-l sm:even:pl-10">
              <dt className="font-serif text-xl font-semibold text-white">{title}</dt>
              <dd className="mt-2 text-base leading-relaxed text-white/70">{text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
