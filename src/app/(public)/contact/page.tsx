import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Fale com a equipa do Obriva sobre a gestão da sua obra ou sobre a participação como obra-piloto.",
};

const { email, phone, location } = siteConfig.contact;

// TODO: confirmar o horário e as reuniões presenciais com a equipa antes de publicar.

const channels: { icon: LucideIcon; label: string; value: string; href?: string; note: string }[] = [
  {
    icon: Mail,
    label: "Email",
    value: email,
    href: `mailto:${email}`,
    note: "Para pedidos de informação e obras-piloto.",
  },
  {
    icon: Phone,
    label: "Telefone",
    value: phone,
    href: `tel:${phone.replace(/\s/g, "")}`,
    note: "Dias úteis, em horário de expediente.",
  },
  {
    icon: MapPin,
    label: "Localização",
    value: location,
    note: "Reuniões presenciais por marcação.",
  },
];

/** O que pedimos numa mensagem de obra-piloto. */
const pilotFields = [
  "Nome e localização da obra (província e município)",
  "Fase actual: planeamento ou execução",
  "Número aproximado de pessoas na equipa",
  "Como gerem hoje documentos, diário e tarefas",
];

const pilotSubject = "Obra-piloto Obriva";
const pilotBody = [
  "Olá, equipa Obriva.",
  "",
  "Gostaríamos de participar como obra-piloto.",
  "",
  ...pilotFields.map((f) => `- ${f}: `),
].join("\n");
const pilotHref = `mailto:${email}?subject=${encodeURIComponent(pilotSubject)}&body=${encodeURIComponent(pilotBody)}`;

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contacto"
        title="Fale connosco"
        intro="Tem dúvidas sobre o Obriva ou quer testá-lo numa obra real? Escreva-nos ou ligue — respondemos a cada pedido."
      />

      {/* 01 — Canais */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading number="01" eyebrow="Canais" title="Como chegar até nós" />

          <div className="mt-12 overflow-x-auto border border-border-strong bg-surface">
            <table className="w-full border-collapse md:min-w-[34rem] text-base">
              <caption className="sr-only">Contactos da equipa Obriva</caption>
              <thead>
                <tr className="bg-sheet-header text-left text-brand-navy">
                  <th scope="col" className="hidden w-48 border-b border-border-strong px-5 py-3 font-semibold md:table-cell">Canal</th>
                  <th scope="col" className="border-b border-border-strong px-4 py-3 font-semibold md:border-l md:px-5">Contacto</th>
                  <th scope="col" className="hidden border-b border-l border-border-strong px-5 py-3 font-semibold md:table-cell">Observações</th>
                </tr>
              </thead>
              <tbody>
                {channels.map(({ icon: Icon, label, value, href, note }) => (
                  <tr key={label} className="border-t border-border first:border-t-0">
                    <th scope="row" className="hidden px-5 py-4 text-left font-normal text-text-secondary md:table-cell">
                      <span className="flex items-center gap-3">
                        <Icon className="h-4.5 w-4.5 text-brand-navy" aria-hidden />
                        {label}
                      </span>
                    </th>
                    <td className="px-4 py-4 break-words md:border-l md:border-border md:px-5">
                      <span className="mb-1 flex items-center gap-2 text-sm text-text-secondary md:hidden">
                        <Icon className="h-4 w-4 text-brand-navy" aria-hidden />
                        {label}
                      </span>
                      {href ? (
                        <a href={href} className="font-serif text-lg font-semibold text-brand-navy underline-offset-4 hover:underline">
                          {value}
                        </a>
                      ) : (
                        <span className="font-serif text-lg font-semibold text-brand-navy">{value}</span>
                      )}
                      <p className="mt-0.5 text-sm text-text-secondary md:hidden">{note}</p>
                    </td>
                    <td className="hidden border-l border-border px-5 py-4 text-text-secondary md:table-cell">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 02 — Obra-piloto */}
      <section className="border-y border-border bg-surface py-20 sm:py-24">
        <Container>
          <SectionHeading
            number="02"
            eyebrow="Obras-piloto"
            title="Quer testar o Obriva numa obra real?"
            description="Estamos a abrir a primeira versão a um pequeno grupo de obras. Acompanhamos a equipa de perto durante a utilização."
          />

          <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-12">
            <div aria-hidden className="hidden md:block" />
            <div>
              <p className="text-base font-semibold text-brand-navy">Na sua mensagem, indique:</p>
              <ol className="mt-4 divide-y divide-border border-y border-brand-navy text-base">
                {pilotFields.map((f, i) => (
                  <li key={f} className="flex gap-4 py-3">
                    <span className="w-6 shrink-0 font-semibold tabular-nums text-text-secondary">{i + 1}.</span>
                    <span className="text-text-primary">{f}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={pilotHref} size="lg">
                  Pedir obra-piloto por email
                </ButtonLink>
                <ButtonLink href="/#faq" variant="outline" size="lg">
                  Ver perguntas frequentes
                </ButtonLink>
              </div>
              <p className="mt-4 text-sm text-text-secondary">
                O botão abre o seu programa de email com a mensagem já preparada.
                Também pode{" "}
                <Link href="/register" className="font-semibold text-brand-navy underline underline-offset-4">
                  criar conta
                </Link>{" "}
                e começar já.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
