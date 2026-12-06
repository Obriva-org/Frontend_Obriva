"use client";

import { useSession } from "@/components/app/SessionProvider";
import { formatPhone } from "@/lib/utils/format";

/*
 * Página inicial da área autenticada (/projects).
 *
 * A lista e a criação de obras (F08) dependem de GET/POST /projects, que ainda
 * não estão na API (B09). Até lá a página mostra o estado vazio, sem dados
 * inventados, e o resumo da conta que vem de GET /auth/me.
 */
export function ProjectsHome() {
  const { user } = useSession();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="border-b-2 border-brand-navy pb-4">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-text-secondary">
          Área autenticada
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">Obras</h1>
        <p className="mt-2 text-lg text-text-secondary">Olá, {user.first_name}. Aqui ficam as obras em que participa.</p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-labelledby="lista-obras" className="border border-border-strong bg-surface">
          <h2 id="lista-obras" className="border-b border-border bg-sheet-header px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-brand-navy">
            Lista de obras
          </h2>
          <div className="bg-drawing-grid px-5 py-14 text-center sm:py-20">
            <p className="font-serif text-2xl font-semibold text-brand-navy">Ainda não há obras para mostrar</p>
            <p className="mx-auto mt-3 max-w-md text-base text-text-secondary">
              A gestão de obras está a ser preparada. Quando estiver disponível, as obras em que participa aparecem
              aqui, e poderá criar uma nova.
            </p>
          </div>
        </section>

        <aside aria-labelledby="a-sua-conta" className="self-start border border-border-strong bg-surface">
          <h2 id="a-sua-conta" className="border-b border-border bg-sheet-header px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-brand-navy">
            A sua conta
          </h2>
          <dl className="divide-y divide-border">
            <Row label="Nome" value={`${user.first_name} ${user.last_name}`} />
            <Row label="Email" value={user.email} />
            <Row label="Telefone" value={formatPhone(user.phone_number)} />
          </dl>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-5 py-3">
      <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-text-secondary">{label}</dt>
      <dd className="mt-0.5 break-words text-base text-text-primary">{value}</dd>
    </div>
  );
}
