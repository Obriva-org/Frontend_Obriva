"use client";

import { useParams } from "next/navigation";

/*
 * Painel da obra. GET /projects/{id} e GET /projects/{id}/dashboard ainda não
 * existem na API, por isso não há nome, estado nem números para mostrar: só o
 * aviso, sem dados inventados.
 */
export function ProjectOverview() {
  const { id } = useParams<{ id: string }>();

  return (
    <section aria-labelledby="titulo-obra" className="border border-border-strong bg-surface">
      <div className="border-b-2 border-brand-navy px-5 py-4">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-text-secondary">Obra n.º {id}</p>
        <h1 id="titulo-obra" className="mt-1 font-serif text-3xl font-semibold text-brand-navy">
          Painel da obra
        </h1>
      </div>
      <div className="bg-drawing-grid px-5 py-14 text-center sm:py-20">
        <p className="font-serif text-2xl font-semibold text-brand-navy">Os dados da obra ainda não estão disponíveis</p>
        <p className="mx-auto mt-3 max-w-md text-base text-text-secondary">
          O painel, os documentos, o diário, as tarefas e as não conformidades aparecem aqui quando cada módulo
          estiver pronto.
        </p>
      </div>
    </section>
  );
}
