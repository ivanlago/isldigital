import type { Metadata } from "next";
import Link from "next/link";
import { Quote } from "../../components/quote";
import { getContactEmail, getWhatsAppNumber } from "../../content/contact";
import { services } from "../../content/site";

export const metadata: Metadata = { title: "Solicitar orçamento", alternates: { canonical: "/orcamento" } };

export default async function QuotePage({ searchParams }: { searchParams: Promise<{ solucao?: string | string[] }> }) {
  const { solucao } = await searchParams;
  return <main className="container section">
    <Link className="text-link" href="/#solucoes">Voltar às soluções</Link>
    <div className="contact quote-page">
      <div><p className="eyebrow">ISL Digital</p><h1>Solicite um orçamento.</h1><p>Conte um pouco sobre sua empresa e o que você precisa desenvolver.</p></div>
      <Quote number={getWhatsAppNumber()} email={getContactEmail()} options={services.map(({ slug, name }) => ({ slug, name }))} selected={typeof solucao === "string" ? solucao : undefined} />
    </div>
  </main>;
}
