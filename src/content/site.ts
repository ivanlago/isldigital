import { Globe2, PanelsTopLeft, Link2, Utensils, ShoppingBag, Blocks, Layers3, Bot, MessageSquare, Workflow, Cable, Wrench } from "lucide-react";

export const groups = ["Desenvolvimento de Software", "Sites e Lojas Virtuais", "Inteligência Artificial e Automação"] as const;

export const services = [
  { slug: "sistemas-personalizados", name: "Sistemas Personalizados", group: 0, icon: Blocks, description: "Aplicações web adaptadas aos processos e às necessidades da sua empresa." },
  { slug: "apis-integracoes", name: "APIs e Integrações", group: 0, icon: Cable, description: "Conecte sistemas, bancos de dados, plataformas de pagamento e serviços externos." },
  { slug: "manutencao-software", name: "Manutenção e Evolução", group: 0, icon: Wrench, description: "Modernize sistemas, melhore a performance e desenvolva novas funcionalidades." },
  { slug: "desenvolvimento-saas", name: "Desenvolvimento de SaaS", group: 0, icon: Layers3, description: "Plataformas com gestão de usuários, assinaturas e painéis para cada operação." },
  { slug: "sites-institucionais", name: "Desenvolvimento de Sites", group: 1, icon: Globe2, description: "Sites rápidos e responsivos que apresentam sua empresa e facilitam o contato com clientes." },
  { slug: "landing-pages", name: "Landing Pages", group: 1, icon: PanelsTopLeft, description: "Páginas focadas em campanhas, lançamentos e captação de clientes." },
  { slug: "e-commerce", name: "Lojas Virtuais", group: 1, icon: ShoppingBag, description: "Venda online com catálogo, pagamentos e gestão de pedidos conforme o escopo." },
  { slug: "minisites", name: "Minisites e Links Inteligentes", group: 1, icon: Link2, description: "Reúna serviços, contatos e links em uma página feita para compartilhar." },
  { slug: "catalogos-digitais", name: "Catálogos Digitais", group: 1, icon: ShoppingBag, description: "Organize seus produtos em um catálogo online com fotos, descrições e preços." },
  { slug: "cardapios-digitais", name: "Cardápios Digitais", group: 1, icon: Utensils, description: "Apresente categorias, fotos e preços em um cardápio acessível por QR Code." },
  { slug: "agentes-ia", name: "Agentes de Inteligência Artificial", group: 2, icon: Bot, description: "Assistentes que atendem, consultam informações e executam tarefas integradas ao seu negócio." },
  { slug: "automacao-whatsapp", name: "Automação WhatsApp", group: 2, icon: MessageSquare, description: "Automatize atendimentos, agendamentos, notificações e a captação de leads." },
  { slug: "automacao-processos", name: "Automação de Processos", group: 2, icon: Workflow, description: "Conecte ferramentas e reduza tarefas repetitivas com fluxos automatizados." },
];

export const aggenda = {
  url: "https://www.aggenda.app.br",
  price: "R$ 39,90",
  trial: "14 dias grátis, sem cartão de crédito",
  features: ["Agendamento online", "Gestão de clientes e equipes", "Controle financeiro e de comissões", "Atendimento automatizado pelo WhatsApp"],
};

export const projects = [
  { name: "Aggenda", category: "SaaS", description: "Plataforma própria de gestão, agendamento e automação empresarial.", url: aggenda.url },
  { name: "Nexorum", category: "Sites institucionais", description: "Website institucional desenvolvido com Next.js, React, TypeScript e Tailwind CSS.", url: "https://www.nexorum.io" },
  { name: "Devialize", category: "Sites institucionais", description: "Site institucional que apresenta as soluções de software e desenvolvimento personalizado da Devialize.", url: "https://www.devialize.com/pt" },
  { name: "DocGuard", category: "Produto próprio", description: "Plataforma da ISL Digital para centralizar documentos, acompanhar vencimentos e organizar renovações.", url: "https://docguard.cloud/" },
];

export const subscriptionProducts = [
  { name: "Minisites", category: "SaaS", description: "Crie uma página com seus serviços, contatos e links para compartilhar com clientes.", url: "https://isl.digital/minisites" },
  { name: "Catálogo Digital", category: "SaaS", description: "Apresente seus produtos em um catálogo online com fotos, preços e consultas pelo WhatsApp.", url: "https://isl.digital/catalogos" },
  { name: "Cardápio Digital", category: "SaaS", description: "Publique seu cardápio com fotos, preços e adicionais para acesso por link ou QR Code.", url: "https://isl.digital/cardapios" },
];

export const process = [
  ["Entendimento", "Identificamos as necessidades e os objetivos do negócio."],
  ["Planejamento", "Definimos o escopo, as funcionalidades e a estratégia."],
  ["Design", "Desenhamos interfaces alinhadas à sua marca."],
  ["Desenvolvimento", "Construímos a solução e suas integrações."],
  ["Validação e publicação", "Testamos, ajustamos e disponibilizamos a solução."],
  ["Evolução", "Apoiamos melhorias contínuas de acordo com o contrato."],
];

export const segments = [
  ["Clínicas e consultórios", "sites-institucionais", "agentes-ia"],
  ["Estética e beleza", "automacao-whatsapp", "sites-institucionais"],
  ["Salões e barbearias", "automacao-whatsapp", "minisites"],
  ["Restaurantes e lanchonetes", "cardapios-digitais", "automacao-whatsapp"],
  ["Profissionais autônomos", "minisites", "landing-pages"],
  ["Escritórios de advocacia", "sites-institucionais", "automacao-processos"],
  ["Comércio e varejo", "e-commerce", "apis-integracoes"],
  ["Prestadores de serviços", "landing-pages", "automacao-whatsapp"],
  ["Empresas de treinamento", "sistemas-personalizados", "landing-pages"],
  ["Pequenas e médias empresas", "sistemas-personalizados", "manutencao-software"],
];

export const technologies = [
  ["Front-end", "Next.js · React · TypeScript · JavaScript · Tailwind CSS"],
  ["Back-end", "Node.js · APIs REST"],
  ["Banco de dados", "PostgreSQL · Neon · Prisma · Drizzle ORM · MySQL · MongoDB · SQLite"],
  ["Infraestrutura", "Vercel · Docker · Coolify · GitHub"],
  ["Automação e IA", "n8n · Inteligência Artificial"],
];

export const faq = [
  ["Quais serviços a ISL Digital oferece?", "Desenvolvemos sites, landing pages, minisites, cardápios digitais, lojas virtuais, sistemas, plataformas SaaS, integrações e automações com IA."],
  ["Vocês desenvolvem sistemas personalizados?", "Sim. Definimos o escopo a partir dos processos e das funcionalidades que sua empresa precisa."],
  ["Quanto custa desenvolver um site?", "O valor depende do escopo, do conteúdo e das integrações. A proposta detalha o que está incluído."],
  ["Qual o prazo para desenvolver um projeto?", "O cronograma é definido na proposta depois de avaliarmos o escopo e as dependências."],
  ["Preciso contratar hospedagem?", "A hospedagem depende do tipo de solução e pode ser tratada na proposta."],
  ["Vocês oferecem manutenção?", "Sim. O suporte e as melhorias podem ser contratados de acordo com a necessidade do projeto."],
  ["É possível automatizar meu atendimento pelo WhatsApp?", "Sim. Podemos desenvolver fluxos de atendimento, captação, agendamento e notificações conforme a necessidade."],
  ["O que é um agente de Inteligência Artificial?", "É um assistente que pode responder perguntas e executar tarefas dentro dos limites definidos no projeto."],
  ["Vocês atendem empresas de outras cidades?", "Sim. Estamos em Salvador e atendemos empresas de todo o Brasil."],
  ["Posso contratar apenas um minisite?", "Sim. Um minisite pode ser contratado como solução independente."],
  ["Como funciona o cardápio digital?", "O cliente acessa categorias, itens e preços pelo celular usando um link ou QR Code."],
  ["Como solicitar um orçamento?", "Na seção Contato, escolha a solução e descreva os objetivos e funcionalidades do seu projeto."],
  ["Quais produtos próprios a ISL Digital oferece?", "O Aggenda é nossa plataforma de gestão, agendamento e automação para negócios de saúde, beleza e bem-estar."],
];
