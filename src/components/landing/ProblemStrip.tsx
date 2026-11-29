import { Container } from "@/components/ui/Container";

const shifts = [
  { from: "Documentos espalhados por emails e pastas", to: "Tudo num só lugar, com versões" },
  { from: "Registos soltos no WhatsApp", to: "Diário de obra organizado por data" },
  { from: "Problemas que se esquecem", to: "Não conformidades acompanhadas até ao fim" },
];

export function ProblemStrip() {
  return (
    <section aria-labelledby="o-que-muda" className="border-b border-border bg-background">
      <Container className="py-12">
        <h2 id="o-que-muda" className="sr-only">O que muda</h2>
        <table className="w-full border-collapse text-left text-base">
          <thead>
            <tr className="border-b border-brand-navy text-sm uppercase tracking-[0.12em] text-text-secondary">
              <th scope="col" className="w-1/2 py-2 pr-4 font-semibold">Hoje</th>
              <th scope="col" className="w-1/2 py-2 pl-4 font-semibold">Com o Obriva</th>
            </tr>
          </thead>
          <tbody>
            {shifts.map((s) => (
              <tr key={s.from} className="border-b border-border align-top">
                <td className="py-3.5 pr-4 text-text-secondary">{s.from}</td>
                <td className="border-l border-border py-3.5 pl-4 font-semibold text-brand-navy">{s.to}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Container>
    </section>
  );
}
