import { cn } from "@/lib/utils/cn";

/*
 * Pré-visualização de um plano de obra, no formato que o público já conhece
 * do Excel e do MS Project: linhas numeradas, colunas com letra e um
 * cronograma de barras por semana. Os dados são ilustrativos.
 */

type Status = "Concluída" | "Em progresso" | "Pendente";

const WEEKS = 6;
const CURRENT_WEEK = 3; // 0-based

const rows: {
  task: string;
  owner: string;
      status: Status;
  /** Semana de início (0-based) e duração em semanas. */
  from: number;
  span: number;
}[] = [
  { task: "Montagem do estaleiro", owner: "Dir. Obra", status: "Concluída", from: 0, span: 1 },
  { task: "Escavação e fundações", owner: "Dir. Obra", status: "Concluída", from: 1, span: 2 },
  { task: "Estrutura, pisos 0–2", owner: "Dir. Obra", status: "Em progresso", from: 2, span: 3 },
  { task: "Revisão proj. eléctrico", owner: "Arquitecto", status: "Em progresso", from: 3, span: 2 },
  { task: "Reinspecção NC-014", owner: "Fiscal", status: "Pendente", from: 5, span: 1 },
  { task: "Alvenarias, piso 0", owner: "Dir. Obra", status: "Pendente", from: 4, span: 2 },
];

const statusStyle: Record<Status, { text: string; bar: string }> = {
  Concluída: { text: "text-emerald-800", bar: "bg-brand-navy" },
  "Em progresso": { text: "text-amber-800", bar: "bg-brand-gold" },
  Pendente: { text: "text-text-secondary", bar: "border border-brand-navy/50 bg-white" },
};

const sheetTabs = ["Tarefas", "Diário", "Documentos", "Não conformidades"];

export function HeroSheet({ className }: { className?: string }) {
  return (
    <figure
      className={cn(
        "border border-border-strong bg-surface text-[0.8rem] shadow-[6px_6px_0_0_rgba(11,25,44,0.08)]",
        className,
      )}
    >
      {/* Barra de título */}
      <div className="flex items-center justify-between border-b border-border-strong bg-brand-navy px-3 py-2 text-white">
        <span className="font-semibold">Plano de obra · Edifício Bloco B</span>
        <span className="hidden text-white/60 tabular-nums sm:inline">Semana 4 de 6</span>
      </div>

      {/*
        A folha completa precisa de ~530px. Onde não cabe (telemóvel e o hero
        em duas colunas entre 1024 e 1280px), mostra-se a lista com
        mini-cronograma, sem deslocamento lateral.
      */}
      <MobilePlan />

      <div className="hidden overflow-x-auto md:block lg:hidden xl:block">
        <table className="w-full min-w-[24rem] border-collapse tabular-nums">
          <caption className="sr-only">
            Exemplo de plano de obra com tarefas, responsáveis, estado e cronograma semanal
          </caption>
          <thead>
            {/* Letras de coluna, como numa folha de cálculo */}
            <tr aria-hidden className="bg-sheet-header text-[0.7rem] text-text-secondary">
              <td className="w-7 border-r border-b border-border" />
              {["A", "B", "C"].map((l) => (
                <td key={l} className="border-r border-b border-border px-2 py-0.5 text-center">
                  {l}
                </td>
              ))}
              <td colSpan={WEEKS} className="border-b border-border px-2 py-0.5 text-center">
                D
              </td>
            </tr>
            <tr className="bg-sheet-header text-left font-semibold text-brand-navy">
              <th scope="col" className="border-r border-b border-border-strong px-1 text-center text-[0.7rem] font-normal text-text-secondary">
                <span className="sr-only">Linha</span>
              </th>
              <th scope="col" className="border-r border-b border-border-strong px-1.5 py-1.5">Tarefa</th>
              <th scope="col" className="border-r border-b border-border-strong px-1.5 py-1.5">Responsável</th>
              <th scope="col" className="border-r border-b border-border-strong px-1.5 py-1.5">Estado</th>
              {Array.from({ length: WEEKS }, (_, w) => (
                <th
                  key={w}
                  scope="col"
                  className={cn(
                    "w-6.5 min-w-6.5 border-b border-border-strong px-0 py-1.5 text-center text-[0.7rem] font-medium",
                    w === CURRENT_WEEK && "bg-brand-gold/25",
                  )}
                >
                  S{w + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.task} className="text-text-primary">
                <td className="border-r border-b border-border bg-sheet-header px-1 text-center text-[0.7rem] text-text-secondary">
                  {i + 1}
                </td>
                <td className="border-r border-b border-border px-1.5 py-1.5 leading-snug">{r.task}</td>
                <td className="border-r border-b border-border px-1.5 py-1.5 whitespace-nowrap">{r.owner}</td>
                <td className={cn("border-r border-b border-border px-1.5 py-1.5 font-medium whitespace-nowrap", statusStyle[r.status].text)}>
                  {r.status}
                </td>
                {Array.from({ length: WEEKS }, (_, w) => {
                  const inBar = w >= r.from && w < r.from + r.span;
                  const first = w === r.from;
                  const last = w === r.from + r.span - 1;
                  return (
                    <td
                      key={w}
                      aria-hidden
                      className={cn(
                        "w-6.5 min-w-6.5 border-b border-border px-0 py-1.5",
                        w === CURRENT_WEEK && "bg-brand-gold/10",
                      )}
                    >
                      {inBar && (
                        <div
                          className={cn(
                            "h-3",
                            statusStyle[r.status].bar,
                            first ? "ml-0.5" : "border-l-0",
                            last ? "mr-0.5" : "border-r-0",
                          )}
                        />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Separadores de folhas, como no Excel */}
      <div aria-hidden className="flex overflow-hidden border-t border-border-strong bg-sheet-header text-[0.75rem]">
        {sheetTabs.map((t, i) => (
          <span
            key={t}
            className={cn(
              "border-r border-border px-3 py-1.5 whitespace-nowrap",
              i === 0 ? "bg-surface font-semibold text-brand-navy" : "text-text-secondary",
            )}
          >
            {t}
          </span>
        ))}
      </div>

      <figcaption className="sr-only">
        Ilustração: um plano de obra no Obriva, organizado como uma folha de cálculo.
      </figcaption>
    </figure>
  );
}

/** Versão para telemóvel: cada tarefa numa linha e o cronograma em 6 colunas fluidas. */
function MobilePlan() {
  return (
    <div className="md:hidden lg:block xl:hidden">
      {/* Régua das semanas */}
      <div aria-hidden className="grid grid-cols-[1.5rem_minmax(0,1fr)] border-b border-border-strong bg-sheet-header">
        <span className="border-r border-border" />
        <div className="grid grid-cols-6 text-center text-[0.7rem] font-medium text-brand-navy">
          {Array.from({ length: WEEKS }, (_, w) => (
            <span key={w} className={cn("py-1", w === CURRENT_WEEK && "bg-brand-gold/25 font-semibold")}>
              S{w + 1}
            </span>
          ))}
        </div>
      </div>

      <ol aria-label="Exemplo de plano de obra: tarefas, responsáveis, estado e semanas" className="tabular-nums">
        {rows.map((r, i) => (
          <li key={r.task} className="grid grid-cols-[1.5rem_minmax(0,1fr)] border-b border-border">
            <span aria-hidden className="border-r border-border bg-sheet-header pt-2 text-center text-[0.7rem] text-text-secondary">
              {i + 1}
            </span>
            <div className="px-2.5 py-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate font-medium text-text-primary">{r.task}</span>
                <span className={cn("shrink-0 text-[0.75rem] font-medium", statusStyle[r.status].text)}>{r.status}</span>
              </div>
              <p className="text-[0.75rem] text-text-secondary">
                {r.owner}
                <span className="sr-only">
                  , semanas {r.from + 1} a {r.from + r.span}
                </span>
              </p>
              {/* Mini-cronograma */}
              <div aria-hidden className="relative mt-1.5 grid h-3 grid-cols-6 -mx-2.5">
                <span
                  className="bg-brand-gold/10"
                  style={{ gridColumn: `${CURRENT_WEEK + 1} / span 1`, gridRow: 1 }}
                />
                <span
                  className={cn("mx-0.5 h-3", statusStyle[r.status].bar)}
                  style={{ gridColumn: `${r.from + 1} / span ${r.span}`, gridRow: 1 }}
                />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
