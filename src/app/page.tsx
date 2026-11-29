import Link from "next/link";
import { ArrowUpRight, Bot, CalendarDays, Check, ChevronDown, CodeXml, Database, Globe2, Layers3, MapPin, MessageCircle, Workflow } from "lucide-react";
import { Navigation } from "../components/navigation";
import { Quote } from "../components/quote";
import { aggenda, faq, groups, process as stages, projects, segments, services, technologies } from "../content/site";

import { getWhatsAppNumber } from "../content/contact";

export const metadata = { alternates: { canonical: "/" } };

function Brand() {
  return <Link href="/#inicio" className="brand"><span><CodeXml size={21} /></span>ISL<span className="brand-light">Digital</span></Link>;
}

function HeroGraphic() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="orbit orbit-outer" /><div className="orbit orbit-middle" /><div className="orbit orbit-inner" />
      <svg className="wires" viewBox="0 0 520 400" fill="none" preserveAspectRatio="none">
        <path d="M75 104h84l56 60h45m170-68h-68l-57 68h-45M65 303h85l66-54h44m180 55h-81l-55-55h-44M260 46v85m0 141v75" />
        <circle cx="260" cy="46" r="4" /><circle cx="260" cy="348" r="4" />
      </svg>
      <div className="core"><div><CodeXml size={59} strokeWidth={1.35} /></div></div>
      <span className="node node-web"><Globe2 /> Web</span>
      <span className="node node-ai"><Bot /> Agentes de IA</span>
      <span className="node node-data"><Database /> Dados</span>
      <span className="node node-flow"><Workflow /> Automação</span>
    </div>
  );
}

function Heading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <header className="section-heading"><p className="eyebrow">{label}</p><h2>{title}</h2>{description && <p>{description}</p>}</header>;
}

export default function Home() {
  const number = getWhatsAppNumber();
  return (
    <>
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>
      <header className="site-header">
        <div className="container topbar">
          <Brand />
          <Navigation solutions={groups.map((group, index) => (
            <div key={group}><strong>{group}</strong>{services.filter((service) => service.group === index).map((service) => (
              <Link key={service.slug} href={`/#${service.slug}`}>{service.name}</Link>
            ))}</div>
          ))}>
            <Link href="/#produtos">Produtos</Link><Link href="/#portfolio">Portfólio</Link><Link href="/#sobre">Sobre</Link><Link href="/#contato">Contato</Link>
          </Navigation>
        </div>
      </header>
      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-kicker">Tecnologia. Inovação. Resultados.</p>
              <h1>Transformamos ideias em <em>soluções digitais.</em></h1>
              <p className="hero-description">Desenvolvemos sites, sistemas, plataformas SaaS e soluções com Inteligência Artificial para empresas que desejam crescer, inovar e transformar sua presença digital.</p>
              <div className="actions"><a className="button primary" href="#contato">Transforme seu negócio <ArrowUpRight size={17} /></a><a className="button secondary" href="#solucoes">Conheça nossas soluções</a></div>
            </div>
            <HeroGraphic />
          </div>
          <ul className="container attributes">{["Desenvolvimento personalizado", "Tecnologia moderna", "Soluções escaláveis", "Atendimento humanizado"].map((item) => <li key={item}><Check size={16} /> {item}</li>)}</ul>
        </section>

        <section className="container section" id="solucoes">
          <Heading label="Soluções" title="Tecnologia para cada etapa do seu negócio." description="Da presença digital à automação inteligente, desenvolvemos soluções que acompanham a evolução da sua empresa." />
          <div className="services-grid">{services.map(({ slug, name, icon: Icon, description }) => (
            <article className="service" key={slug} id={slug}>
              <div className="service-icon"><Icon size={22} /></div><Icon className="service-watermark" aria-hidden="true" />
              <h3>{name}</h3><p>{description}</p>
              <Link className="text-link" href={`/orcamento?solucao=${slug}`}>Solicitar orçamento <ArrowUpRight size={15} /></Link>
            </article>
          ))}</div>
        </section>

        <section className="band" id="produtos">
          <div className="container section">
            <Heading label="Produtos próprios" title="Conheça nossos produtos digitais." description="Criamos soluções próprias para resolver desafios reais de empresas e profissionais." />
            <article className="product">
              <div>
                <div className="product-mark"><CalendarDays size={23} /> Aggenda</div>
                <h3>Gestão e agendamento em uma só plataforma.</h3>
                <p>Para clínicas, consultórios, salões, barbearias e profissionais de saúde, beleza e bem-estar.</p>
                <ul className="product-list">{aggenda.features.map((feature) => <li key={feature}><Check size={17} /> {feature}</li>)}</ul>
                <p className="price">A partir de <strong>{aggenda.price}</strong> por mês<br />{aggenda.trial}.</p>
                <div className="actions"><a className="button primary" href={aggenda.url}>Conheça o Aggenda <ArrowUpRight size={16} /></a><a className="button secondary" href={`${aggenda.url}/#planos`}>Experimente grátis</a></div>
              </div>
              <figure className="product-art">
                <div className="product-orbit" aria-hidden="true" />
                <div className="product-window" aria-hidden="true">
                  <div className="window-top"><i /><i /><i /><span>Aggenda</span></div>
                  <div className="calendar"><CalendarDays size={34} /><div>{Array.from({ length: 21 }, (_, index) => <i key={index} />)}</div></div>
                </div>
                <div className="product-phone" aria-hidden="true"><Workflow size={30} /><i /><i /><i /></div>
                <figcaption>Ilustração conceitual do produto</figcaption>
              </figure>
            </article>
          </div>
        </section>

        <section className="container section" id="portfolio">
          <Heading label="Portfólio" title="Projetos que transformam ideias em realidade." />
          <div className="two-grid">{projects.map((project, index) => (
            <article className="project" key={project.name}>
              <div className={`project-cover project-cover-${index}`} aria-hidden="true">{index === 0 ? <CalendarDays size={36} /> : <Layers3 size={36} />}</div>
              <div className="project-copy"><p className="eyebrow">{project.category}</p><h3>{project.name}</h3><p>{project.description}</p><a className="text-link" href={project.url}>Visitar {project.name} <ArrowUpRight size={15} /></a></div>
            </article>
          ))}</div>
        </section>

        <section className="band" id="sobre"><div className="container section about-grid">
          <div><Heading label="Sobre a ISL Digital" title="Mais do que desenvolver software, criamos soluções." />
            <p>Somos uma empresa de engenharia de software em Salvador, Bahia, com atendimento em todo o Brasil. Desenvolvemos websites, sistemas e automações que ajudam empresas a simplificar processos e ampliar sua presença digital.</p>
            <p>Combinamos desenvolvimento, experiência do usuário e visão de negócio. Cada projeto parte das necessidades do cliente e considera segurança, performance e evolução do software desde o início.</p>
          </div>
          <div className="tech"><h3>Tecnologias que utilizamos</h3>{technologies.map(([label, items]) => <div key={label}><strong>{label}</strong><p>{items}</p></div>)}</div>
        </div></section>

        <section className="container section"><Heading label="Processo" title="Da ideia à solução." />
          <ol className="process-grid">{stages.map(([title, description], index) => <li key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
        </section>

        <section className="band"><div className="container section"><Heading label="Segmentos" title="Soluções para o seu dia a dia." />
          <div className="segment-grid">{segments.map(([title, ...slugs]) => <article key={title}><h3>{title}</h3>{slugs.map((slug) => <Link key={slug} className="text-link" href={`#${slug}`}>{services.find((service) => service.slug === slug)?.name}</Link>)}{title === "Clínicas e consultórios" && <a className="text-link" href="#produtos">Aggenda</a>}</article>)}</div>
        </div></section>

        <section className="container section faq-grid"><Heading label="FAQ" title="Perguntas frequentes." /><div>{faq.map(([question, answer]) => <details className="faq" key={question}><summary>{question}<ChevronDown size={16} /></summary><p>{answer}</p></details>)}</div></section>

        <section className="container section" id="contato"><div className="contact">
          <div><Heading label="Contato" title="Seu próximo projeto começa aqui." description="Conte o que sua empresa precisa para começarmos a definir o projeto." />
            <p className="location"><MapPin size={17} /> Salvador, Bahia · Atendimento em todo o Brasil</p>
            {number && <Link className="button secondary" href={`https://wa.me/${number}`}>Conversar pelo WhatsApp</Link>}
          </div>
          <Quote number={number} options={services.map(({ slug, name }) => ({ slug, name }))} />
        </div></section>
      </main>
      {number && <Link className="whatsapp" href={`https://wa.me/${number}`} aria-label="Conversar pelo WhatsApp"><MessageCircle size={25} /></Link>}
      <footer className="site-footer"><div className="container"><div className="footer-grid">
        <div><Brand /><p>Tecnologia que transforma negócios.</p></div>
        <div><strong>Empresa</strong><a href="#sobre">Sobre</a><a href="#portfolio">Portfólio</a><a href="#contato">Contato</a></div>
        <div><strong>Soluções</strong><a href="#solucoes">Todos os serviços</a><a href="#sites-institucionais">Sites</a><a href="#agentes-ia">Inteligência Artificial</a></div>
        <div><strong>Produtos</strong><a href="#produtos">Aggenda</a></div>
      </div><div className="footer-bottom"><span>© {new Date().getFullYear()} ISL Desenvolvimento e Tecnologia</span><span>Salvador, Bahia, Brasil</span></div></div></footer>
    </>
  );
}
