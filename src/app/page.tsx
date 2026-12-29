import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { HomeHeader } from "../components/home-header";
import { OfferCarousel } from "../components/offer-carousel";
import { Quote } from "../components/quote";
import { getContactEmail, getWhatsAppNumber } from "../content/contact";
import { servicePageHref } from "../content/service-pages";
import { aggenda, faq, groups, projects, services } from "../content/site";

export const metadata: Metadata = {
  title: { absolute: "ISL Digital | Software, sites e SaaS" },
  description: "Sistemas sob medida, sites e produtos SaaS da ISL Digital. Conheça nosso portfólio e prepare seu pedido de orçamento.",
  alternates: { canonical: "/" },
  verification: { google: "Nx97LLJOpKucmw1lgdvee9N5B9bc15bXj0iEjv-gaX4" },
};

const offers = [
  { title: "Aggenda", image: "aggenda", mobile: true, href: aggenda.url, action: "Conhecer o Aggenda", productLink: { href: `${aggenda.url}/#planos`, label: "Ver planos" } },
  { title: "Expirion", image: "expirion", mobile: true, href: "https://expirion.cloud", action: "Conhecer o Expirion" },
  { title: "Landing Pages", image: "landing-pages", mobile: true, href: "/?solucao=landing-pages#orcamento", action: "Pedir orçamento de landing page" },
  { title: "Sites Institucionais", image: "sites", mobile: true, href: "/?solucao=sites-institucionais#orcamento", action: "Pedir orçamento de site" },
  { title: "Minisites", image: "minisites", mobile: true, href: "/?solucao=minisites#orcamento", action: "Pedir orçamento de minisite", productLink: { href: "https://isl.digital/minisites", label: "Acessar Minisites" } },
  { title: "Catálogos Digitais", image: "catalogos", mobile: true, href: "/?solucao=catalogos-digitais#orcamento", action: "Pedir orçamento de catálogo", productLink: { href: "https://isl.digital/catalogos", label: "Acessar Catálogo Digital" } },
  { title: "Cardápios Digitais", image: "cardapios", href: "/?solucao=cardapios-digitais#orcamento", action: "Pedir orçamento de cardápio", productLink: { href: "https://isl.digital/cardapios", label: "Acessar Cardápio Digital" } },
];

const steps = [
  ["Conversa", "Entendemos seu negócio e o que você precisa resolver."],
  ["Proposta", "Você recebe escopo, prazo e valor por escrito."],
  ["Desenvolvimento", "Você acompanha a construção em entregas parciais."],
  ["Entrega e suporte", "Publicamos o projeto e damos continuidade ao suporte conforme a proposta."],
];

export default function Home() {
  const phone = getWhatsAppNumber();
  const email = getContactEmail();
  const whatsapp = phone ? `https://wa.me/${phone}` : undefined;

  return (
    <div className="new-home" id="nova-home">
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>
      <HomeHeader />
      <main id="conteudo">
        <section className="landing-hero" id="inicio"><div className="wrap hg">
          <div>
            <p className="eyeline">Desenvolvimento de Software</p>
            <h1>Software, sites e SaaS que fazem o seu <span className="gt">negócio vender mais.</span></h1>
            <p className="l">Criamos sistemas sob medida, sites e produtos digitais.</p>
            <div className="row"><a className="btn p" href="#portfolio">Ver portfólio</a><a className="btn" href="#orcamento">Pedir orçamento</a></div>
          </div>
          <OfferCarousel offers={offers} />
        </div></section>

        <section id="solucoes"><div className="wrap">
          <h2>Soluções para cada etapa do seu negócio</h2>
          <p className="sub">Da criação e evolução de sistemas à presença digital e à automação.</p>
          {groups.map((group, index) => <div className="featured" key={group}>
            <h3>{group}</h3>
            <div className="grid">{services.filter((service) => service.group === index).map(({ slug, name, description, icon: Icon }) => {
              const href = servicePageHref(slug);
              return <article className="sol" id={slug} key={slug}>
                <Icon size={25} aria-hidden="true" /><b>{name}</b><p>{description}</p>
                <div className="row">
                  {href && <Link className="btn sm" href={href} aria-label={`Conhecer ${name}`}>Saiba mais</Link>}
                  <Link className="btn sm" href={`/?solucao=${slug}#orcamento`}>Pedir orçamento</Link>
                </div>
              </article>;
            })}</div>
          </div>)}
        </div></section>

        <section id="portfolio" aria-labelledby="portfolio-title"><div className="wrap">
          <h2 id="portfolio-title">Projetos selecionados</h2>
          <p className="sub">Sites desenvolvidos pela ISL Digital.</p>
          <div className="selected-projects">
            {projects.map(({ name, description, url, screenshot }) => (
              <article className="card" key={name}>
                <Image className="project-screenshot" src={screenshot} alt={`Página inicial da ${name}`} width={1440} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1160px) 50vw, 550px" />
                <div className="bd">
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <div className="row">
                    <a className="btn sm" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar site da ${name} (abre em nova aba)`}>Visitar site</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div></section>

        <section id="como-funciona"><div className="wrap">
          <h2>Como funciona</h2>
          <p className="sub">Do primeiro contato à entrega e ao suporte.</p>
          <div className="tl">{steps.map(([title, description], index) => <article className="st" key={title}>
            <span className="n" aria-hidden="true">{index + 1}</span><h3>{title}</h3><p>{description}</p>
          </article>)}</div>
        </div></section>

        <section id="sobre"><div className="wrap narrow">
          <h2>Sobre a ISL Digital</h2>
          <p>A ISL Digital é liderada por um desenvolvedor com cerca de 20 anos de experiência em software, da criação de sistemas à integração e evolução de aplicações. Com sede em Salvador, Bahia, atendemos empresas de todo o Brasil.</p>
        </div></section>

        <section id="orcamento"><div className="wrap narrow">
          <h2>Peça seu orçamento</h2>
          <p className="sub">Conte o que você precisa e prepare um resumo do projeto.</p>
          <Suspense><Quote number={phone} email={email} options={services.map(({ slug, name }) => ({ slug, name }))} /></Suspense>
        </div></section>

        <section id="faq"><div className="wrap narrow">
          <h2>Perguntas frequentes</h2>
          {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div></section>

        <section><div className="wrap"><div className="fin">
          <h2>Pronto para tirar sua ideia do papel?</h2>
          <p>Fale com a ISL Digital e receba uma proposta sob medida.</p>
          <a className="btn" href="#orcamento">Pedir orçamento</a>
        </div></div></section>
      </main>

      <footer id="contato"><div className="wrap">
        <div className="fgrid">
          <div><a className="logo" href="#inicio"><span className="mk" aria-hidden="true">ISL</span>ISL Digital</a>
            <p className="foot-note">ISL Desenvolvimento e Tecnologia</p>
            <p>Salvador, Bahia · Atendimento em todo o Brasil</p>
          </div>
          <div className="foot-links"><strong>Explore</strong><a href="#solucoes">Soluções</a><a href="#portfolio">Portfólio</a><a href="#produtos">Produtos</a><a href="#sobre">Sobre</a></div>
          <div className="foot-links"><strong>Legal</strong><a href="/privacidade">Política de Privacidade</a><a href="/termos">Termos de Serviço</a></div>
          <div className="foot-links"><strong>Contato</strong>
            <a href="#orcamento">Solicitar orçamento</a>
            {email && <a href={`mailto:${email}`}>{email}</a>}
            {whatsapp && <a href={whatsapp}>Conversar pelo WhatsApp</a>}
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} ISL Digital. Todos os direitos reservados.</p>
      </div></footer>
      {whatsapp && <a className="wa" href={whatsapp} aria-label="Falar no WhatsApp"><MessageCircle size={25} /></a>}
    </div>
  );
}
