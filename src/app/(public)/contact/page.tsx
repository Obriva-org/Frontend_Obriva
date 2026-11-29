import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Fale com a equipa do Obriva sobre a gestão da sua obra ou sobre a participação como obra-piloto.",
};

const { email, phone, location } = siteConfig.contact;

const channels: { label: string; value: string; href?: string }[] = [
  { label: "Email", value: email, href: `mailto:${email}` },
  { label: "Telefone", value: phone, href: `tel:${phone.replace(/\s/g, "")}` },
  { label: "Morada", value: location },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contacto"
        title="Fale connosco"
        intro="Preencha a ficha com os seus dados e a mensagem. Se o pedido for sobre uma obra concreta, indique-a — ajuda-nos a responder melhor."
      />

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] lg:gap-14">
          {/* Coluna lateral: contactos directos e obras-piloto */}
          <aside className="order-last lg:order-first lg:pt-2">
            <h2 className="border-t border-brand-navy pt-5 text-sm font-semibold uppercase tracking-[0.14em] text-text-secondary">
              Contactos directos
            </h2>
            <dl className="mt-2 divide-y divide-border">
              {channels.map((c) => (
                <div key={c.label} className="py-4">
                  <dt className="text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-text-secondary">
                    {c.label}
                  </dt>
                  <dd className="mt-1 font-serif text-lg font-semibold break-words text-brand-navy">
                    {c.href ? (
                      <a href={c.href} className="underline-offset-4 hover:underline">
                        {c.value}
                      </a>
                    ) : (
                      c.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 border-l-2 border-brand-gold bg-surface px-5 py-5">
              <h2 className="font-serif text-xl font-semibold text-brand-navy">Obras-piloto</h2>
              <p className="mt-2 text-base leading-relaxed text-text-secondary">
                Estamos a abrir a primeira versão a um pequeno grupo de obras. Para
                participar, escolha <strong className="font-semibold text-text-primary">Obra-piloto</strong> no
                assunto e preencha a secção 3 da ficha.
              </p>
            </div>

            <p className="mt-8 text-base text-text-secondary">
              Antes de escrever, veja se a resposta já está nas{" "}
              <Link href="/#faq" className="font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-gold-hover">
                perguntas frequentes
              </Link>
              .
            </p>
          </aside>

          <ContactForm />
        </Container>
      </section>
    </>
  );
}
