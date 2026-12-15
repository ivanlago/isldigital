import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicePageHref, servicePages } from "../../../content/service-pages";
import { groups, services } from "../../../content/site";

type ServicePageProps = { params: Promise<{ slug: string }> };

function findServicePage(slug: string) {
  const path = servicePageHref(slug);
  const service = services.find((item) => item.slug === slug);
  const details = servicePages[slug];
  if (!path || !service || !details) notFound();
  return { path, service, details };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return services.filter(({ slug }) => servicePageHref(slug)).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { path, service } = findServicePage((await params).slug);
  return { title: service.name, description: service.description, alternates: { canonical: path } };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { service, details } = findServicePage((await params).slug);
  return (
    <main className="container section">
      <Link className="text-link" href="/#solucoes">Ver todas as soluções</Link>
      <article className="contact quote-page">
        <div>
          <p className="eyebrow">{groups[service.group]}</p>
          <h1>{service.name}</h1>
          <p>{service.description}</p>
          <p>{details.introduction}</p>
          <div className="actions"><Link className="button primary" href={`/?solucao=${service.slug}#orcamento`}>Solicitar orçamento</Link></div>
        </div>
        <div className="tech">
          <h2 className="service-examples-title">Onde podemos ajudar</h2>
          <ul>{details.examples.map((example) => <li key={example}>{example}</li>)}</ul>
        </div>
      </article>
    </main>
  );
}
