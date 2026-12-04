import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features: { title: string; text: string }[] = [
  {
    title: "Gestão documental",
    text: "Plantas, contratos e especialidades organizados por categoria, com histórico de versões e download protegido.",
  },
  {
    title: "Diário de obra",
    text: "Registo diário do trabalho com fotografias. Correcções ficam registadas com o motivo.",
  },
  {
    title: "Tarefas e prazos",
    text: "Crie tarefas, atribua responsáveis e acompanhe o estado e os prazos de cada uma.",
  },
  {
    title: "Não conformidades",
    text: "O Fiscal regista o problema com fotografias e acompanha a correcção até à reinspecção.",
  },
  {
    title: "Equipa e papéis",
    text: "Convide participantes por email. Cada papel vê e faz apenas o que lhe compete.",
  },
  {
    title: "Histórico e auditoria",
    text: "Cada acção importante fica registada: quem fez, o quê e quando.",
  },
];

export function Features() {
  return (
    <section id="funcionalidades" className="py-14 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          number="01"
          eyebrow="Funcionalidades"
          title="O essencial para acompanhar a obra no dia a dia"
          description="Seis módulos pensados para a rotina real do estaleiro, sem complicação."
        />

        <ol className="mt-12 grid border-t border-l border-border bg-surface sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, text }, i) => (
            <li key={title} className="border-r border-b border-border p-6 sm:p-7">
              <span className="text-sm font-semibold tabular-nums text-text-secondary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-serif text-xl font-semibold text-brand-navy">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-text-secondary">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
