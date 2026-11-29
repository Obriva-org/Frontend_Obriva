import { Check, Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/*
 * Matriz de permissões do MVP 1 (Documentação de Alinhamento, secção 7),
 * apresentada como tabela — o formato que o público usa no dia a dia.
 */

const roles = ["Diretor de Obra", "Fiscal", "Arquiteto / Projetista", "Dono da Obra"] as const;

type Cell = boolean | string;

const rows: { action: string; cells: [Cell, Cell, Cell, Cell] }[] = [
  { action: "Consultar documentos, diários, tarefas e painel", cells: [true, true, true, true] },
  { action: "Editar a obra e mudar o seu estado", cells: [true, false, false, false] },
  { action: "Convidar participantes e definir papéis", cells: [true, false, false, false] },
  { action: "Carregar documentos e publicar versões", cells: [true, false, true, false] },
  { action: "Preencher o diário de obra", cells: [true, false, false, false] },
  { action: "Criar e atribuir tarefas", cells: [true, false, false, false] },
  { action: "Actualizar o estado de uma tarefa", cells: [true, "Se responsável", "Se responsável", false] },
  { action: "Registar não conformidades", cells: [false, true, false, false] },
  { action: "Corrigir não conformidades", cells: [true, false, "Se responsável", false] },
  { action: "Reinspeccionar e encerrar", cells: [false, true, false, false] },
];

function CellMark({ value }: { value: Cell }) {
  if (value === true)
    return (
      <>
        <Check className="mx-auto h-5 w-5 text-brand-navy" aria-hidden />
        <span className="sr-only">Sim</span>
      </>
    );
  if (value === false)
    return (
      <>
        <Minus className="mx-auto h-4 w-4 text-border-strong" aria-hidden />
        <span className="sr-only">Não</span>
      </>
    );
  return <span className="text-sm text-text-secondary">{value}</span>;
}

export function Roles() {
  return (
    <section id="para-quem" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          number="03"
          eyebrow="Para quem"
          title="Cada interveniente vê e faz o que lhe compete"
          description="O papel é definido em cada obra. A mesma pessoa pode ter papéis diferentes em obras diferentes."
        />

        <div className="mt-12 overflow-x-auto border border-border-strong bg-surface">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <caption className="sr-only">Permissões de cada papel numa obra</caption>
            <thead>
              <tr className="bg-brand-navy text-left text-white">
                <th scope="col" className="px-4 py-3 font-semibold">Acção</th>
                {roles.map((r) => (
                  <th key={r} scope="col" className="w-36 border-l border-white/15 px-3 py-3 text-center font-semibold">
                    {r}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.action} className={i % 2 ? "bg-sheet-header/60" : undefined}>
                  <th scope="row" className="border-t border-border px-4 py-3 text-left font-normal text-text-primary">
                    {row.action}
                  </th>
                  {row.cells.map((c, j) => (
                    <td key={j} className="border-t border-l border-border px-3 py-3 text-center">
                      <CellMark value={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
