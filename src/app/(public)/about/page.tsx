import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta } from "@/components/landing/FinalCta";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "O Obriva é uma plataforma web de gestão de obras para equipas de construção em Angola: documentos, diário de obra, tarefas e não conformidades num só lugar.",
};

const problems = [
  {
    title: "Documentos dispersos",
    text: "Plantas e contratos circulam por email e WhatsApp. Ninguém tem a certeza de qual é a versão em vigor.",
  },
  {
    title: "Diário em papel",
    text: "O registo diário fica num caderno ou numa folha solta, difícil de consultar quando é preciso.",
  },
  {
    title: "Problemas esquecidos",
    text: "Uma não conformidade detectada em obra perde-se entre mensagens e só volta a aparecer tarde demais.",
  },
];

const principles = [
  {
    title: "Acesso por obra",
    text: "Cada pessoa vê apenas as obras em que participa, com as permissões do seu papel nessa obra.",
  },
  {
    title: "Nada se perde",
    text: "Versões anteriores de documentos, correcções ao diário e acções importantes ficam sempre registadas.",
  },
  {
    title: "Simples como uma folha de cálculo",
    text: "Listas, tabelas e estados claros, no formato que a equipa já usa no dia a dia.",
  },
  {
    title: "Feito para o estaleiro",
    text: "Funciona no computador do escritório e no telemóvel, para registar o diário e fotografias na própria obra.",
  },
];

const now = [
  "Contas, convites por email e papéis por obra",
  "Registo e acompanhamento de obras",
  "Documentos com categorias e histórico de versões",
  "Diário de obra com fotografias",
  "Tarefas com responsável, estado e prazo",
  "Não conformidades com correcção e reinspecção",
];

const later = [
  "Autos de medição e aprovação financeira",
  "Pedidos de informação e de alteração",
  "Comentários e notificações",
  "Cronograma com dependências entre tarefas",
  "Modo offline e aplicação móvel",
  "Assinatura electrónica e integrações",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="Sobre"
        title="Gestão de obras pensada para a realidade angolana"
        intro="O Obriva é uma plataforma web que reúne num só lugar a informação de cada obra: documentos, diário, tarefas e não conformidades, partilhados por toda a equipa com o acesso certo para cada papel."
      />

      {/* 01 — O problema */}
      <section className="py-14 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            number="01"
            eyebrow="Porquê"
            title="A informação da obra não pode viver em conversas soltas"
            description="Em muitas obras, decisões importantes ficam espalhadas por telefones, emails e cadernos. Quando surge uma dúvida, é difícil saber o que foi decidido, quando e por quem."
          />
          <ol className="mt-12 grid border-t border-l border-border bg-surface md:grid-cols-3">
            {problems.map((p, i) => (
              <li key={p.title} className="border-r border-b border-border p-6 sm:p-7">
                <span className="text-sm font-semibold tabular-nums text-text-secondary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-brand-navy">{p.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-text-secondary">{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 02 — Princípios */}
      <section className="border-y border-border bg-surface py-14 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            number="02"
            eyebrow="Como pensamos"
            title="Quatro princípios que orientam o produto"
          />
          <dl className="mt-12 grid border-t border-border sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-b border-border py-6 sm:odd:pr-10 sm:even:border-l sm:even:pl-10">
                <dt className="font-serif text-xl font-semibold text-brand-navy">{p.title}</dt>
                <dd className="mt-2 text-base leading-relaxed text-text-secondary">{p.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* 03 — Fase actual e próximos passos */}
      <section id="proximos-passos" className="py-14 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            number="03"
            eyebrow="Em que fase estamos"
            title="Primeira versão, a começar em obras-piloto"
            description="Começamos pelo essencial e acompanhamos de perto as primeiras equipas. O que fica para depois será construído a partir do que aprendermos com elas."
          />

          {/* Abaixo de 768px: duas listas, uma por baixo da outra */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 md:hidden">
            {[
              { title: "Disponível na primeira versão", items: now, tone: "text-text-primary" },
              { title: "Previsto para mais tarde", items: later, tone: "text-text-secondary" },
            ].map((col) => (
              <section key={col.title} className="border border-border-strong bg-surface">
                <h3 className="bg-brand-navy px-4 py-3 font-semibold text-white">{col.title}</h3>
                <ul className="divide-y divide-border">
                  {col.items.map((item) => (
                    <li key={item} className={`px-4 py-2.5 text-base ${col.tone}`}>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* A partir de 768px: tabela lado a lado */}
          <div className="mt-12 hidden overflow-x-auto border border-border-strong bg-surface md:block">
            <table className="w-full min-w-[36rem] border-collapse text-base">
              <caption className="sr-only">Funcionalidades disponíveis agora e previstas para versões futuras</caption>
              <thead>
                <tr className="bg-brand-navy text-left text-white">
                  <th scope="col" className="w-1/2 px-5 py-3 font-semibold">Disponível na primeira versão</th>
                  <th scope="col" className="w-1/2 border-l border-white/15 px-5 py-3 font-semibold">Previsto para mais tarde</th>
                </tr>
              </thead>
              <tbody>
                {now.map((item, i) => (
                  <tr key={item} className={i % 2 ? "bg-sheet-header/60" : undefined}>
                    <td className="border-t border-border px-5 py-3 text-text-primary">{item}</td>
                    <td className="border-t border-l border-border px-5 py-3 text-text-secondary">{later[i]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-base text-text-secondary">
            Tem uma obra que podia servir de piloto?{" "}
            <Link href="/contact" className="font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-gold-hover">
              Fale connosco
            </Link>
            .
          </p>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
