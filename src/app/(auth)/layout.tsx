import Link from "next/link";
import { Logo } from "@/components/layout/Logo";

/*
 * Layout das páginas de autenticação: sem cabeçalho nem rodapé do site.
 * À esquerda, um painel azul-marinho em forma de prancha técnica (só em ecrãs
 * grandes); à direita, o formulário sobre papel quadriculado.
 */

const titleBlock = [
  { label: "Documentos", value: "Versões e histórico" },
  { label: "Diário", value: "Registo com fotografias" },
  { label: "Tarefas", value: "Responsável e prazo" },
  { label: "Não conformidades", value: "Até à reinspecção" },
];

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      {/* Painel lateral */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-brand-navy px-12 py-10 text-white lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[24px_24px]"
        />
        <div className="relative">
          <Logo />
        </div>

        <div className="relative max-w-md">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-gold">
            Gestão de obras · Angola
          </p>
          <p className="mt-5 font-serif text-4xl leading-[1.15] font-semibold text-balance">
            Toda a informação da sua obra{" "}
            <em className="font-normal text-brand-gold italic">num só lugar.</em>
          </p>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Cada pessoa vê apenas as obras em que participa, com as permissões do seu papel.
          </p>
        </div>

        {/* Carimbo da prancha */}
        <dl className="relative grid grid-cols-2 border border-white/25">
          {titleBlock.map((f, i) => (
            <div
              key={f.label}
              className={`px-4 py-3 ${i % 2 ? "border-l border-white/25" : ""} ${i > 1 ? "border-t border-white/25" : ""}`}
            >
              <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/55">{f.label}</dt>
              <dd className="mt-0.5 font-serif text-base font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </aside>

      {/* Área do formulário */}
      <main className="bg-drawing-grid flex flex-col px-4 py-8 sm:px-8 lg:px-14">
        <div className="flex items-center justify-between lg:justify-end">
          <Logo tone="dark" className="lg:hidden" />
          <Link
            href="/"
            className="text-sm font-semibold text-text-secondary underline-offset-4 hover:text-brand-navy hover:underline"
          >
            ← Voltar ao site
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </main>
    </div>
  );
}
