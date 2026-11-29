import { FileText } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroSheet } from "@/components/landing/HeroSheet";

/*
 * Hero desenhado como uma prancha técnica: papel quadriculado, moldura com
 * régua de coordenadas e carimbo (legenda) no rodapé — a linguagem visual que
 * quem trabalha em obra já conhece das plantas.
 */

const columns = ["A", "B", "C", "D", "E", "F", "G", "H"];
const rows = ["1", "2", "3", "4"];

/** Campos do carimbo, como na legenda de uma planta. */
const titleBlock = [
  { label: "Obra", value: "A sua, organizada" },
  { label: "Módulos", value: "Documentos · Diário · Tarefas · NC" },
  { label: "Acesso", value: "Por obra e por papel" },
  { label: "Histórico", value: "Sempre preservado" },
];

export function Hero() {
  return (
    <section className="bg-drawing-grid border-b border-border">
      <Container className="py-8 sm:py-10 lg:py-12">
        {/* Moldura da prancha */}
        <div className="relative border border-brand-navy/40 sm:m-5">
          <Ruler />

          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 py-12 sm:px-10 sm:py-14 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-16">
            <div>
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-text-secondary">
                <span aria-hidden className="h-px w-8 bg-brand-navy/50" />
                Gestão de obras · Angola
              </p>

              <h1 className="mt-6 text-balance font-serif text-[2.5rem] font-semibold leading-[1.08] text-brand-navy sm:text-[3.4rem]">
                Toda a informação da sua obra{" "}
                <em className="font-normal italic text-brand-gold-hover">num só lugar.</em>
              </h1>

              <p className="mt-7 max-w-lg text-pretty text-lg leading-relaxed text-text-secondary">
                Plantas, diário de obra, tarefas e não conformidades, organizados
                como está habituado a trabalhar — do Diretor de Obra ao Dono da Obra.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/register" size="lg">
                  Criar conta
                </ButtonLink>
                <ButtonLink href="/#funcionalidades" variant="outline" size="lg">
                  Ver funcionalidades
                </ButtonLink>
              </div>
            </div>

            {/* Plano de obra com a ficha de um documento sobreposta */}
            <div className="relative lg:pb-36">
              <HeroSheet />
              <DocumentCard className="mt-5 lg:absolute lg:bottom-0 lg:-left-8 lg:mt-0 lg:w-72" />
            </div>
          </div>

          <TitleBlock />
        </div>
      </Container>
    </section>
  );
}

/** Régua de coordenadas da prancha (letras em cima, números à esquerda). */
function Ruler() {
  return (
    <div aria-hidden className="pointer-events-none hidden sm:block">
      <div className="absolute inset-x-0 -top-5 flex text-[0.65rem] font-medium text-brand-navy/50">
        {columns.map((c) => (
          <span key={c} className="flex-1 border-l border-brand-navy/25 pl-1.5 first:border-l-0">
            {c}
          </span>
        ))}
      </div>
      <div className="absolute inset-y-0 -left-5 flex flex-col text-[0.65rem] font-medium text-brand-navy/50">
        {rows.map((r) => (
          <span key={r} className="flex flex-1 items-start border-t border-brand-navy/25 pt-1.5 first:border-t-0">
            {r}
          </span>
        ))}
      </div>
      {/* Marcas de canto, como nas folhas de desenho */}
      <span className="absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-brand-navy" />
      <span className="absolute -top-px -right-px h-4 w-4 border-t-2 border-r-2 border-brand-navy" />
      <span className="absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-brand-navy" />
      <span className="absolute -right-px -bottom-px h-4 w-4 border-r-2 border-b-2 border-brand-navy" />
    </div>
  );
}

/** Ficha de um documento com versões — mostra o módulo documental. */
function DocumentCard({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`border border-border-strong bg-surface p-4 shadow-[5px_5px_0_0_rgba(11,25,44,0.1)] ${className ?? ""}`}
    >
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-brand-navy/30 text-brand-navy">
          <FileText className="h-4.5 w-4.5" />
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-brand-navy">Planta — Piso 1</p>
          <p className="text-sm text-text-secondary">Arquitectura · PDF · 3 versões</p>
        </div>
      </div>
      <ol className="mt-3 space-y-1.5 border-t border-border pt-3 text-sm tabular-nums">
        <li className="flex justify-between gap-2">
          <span className="font-semibold text-brand-navy">Rev. 03 · actual</span>
          <span className="text-text-secondary">12/03</span>
        </li>
        <li className="flex justify-between gap-2 text-text-secondary">
          <span>Rev. 02</span>
          <span>27/02</span>
        </li>
        <li className="flex justify-between gap-2 text-text-secondary">
          <span>Rev. 01</span>
          <span>09/02</span>
        </li>
      </ol>
    </div>
  );
}

/** Carimbo da prancha: o resumo do produto em formato de legenda técnica. */
function TitleBlock() {
  return (
    <dl className="grid border-t border-brand-navy/40 sm:grid-cols-2 lg:grid-cols-[1.1fr_repeat(4,minmax(0,1fr))]">
      <div className="flex items-center gap-3 border-b border-brand-navy/20 bg-brand-navy px-5 py-4 text-white sm:col-span-2 lg:col-span-1 lg:border-b-0">
        <span className="font-serif text-2xl font-semibold">
          Obr<span className="text-brand-gold">iva</span>
        </span>
        <span className="text-xs uppercase tracking-[0.14em] text-white/60">Folha 01 / 01</span>
      </div>
      {titleBlock.map((f) => (
        <div
          key={f.label}
          className="border-b border-brand-navy/20 px-5 py-3 sm:odd:border-r lg:border-b-0 lg:border-l lg:odd:border-r-0"
        >
          <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-text-secondary">
            {f.label}
          </dt>
          <dd className="mt-1 font-serif text-[1.05rem] font-semibold text-brand-navy">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
