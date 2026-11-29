export const servicePages: Record<string, { introduction: string; examples: string[] } | undefined> = {
  "sistemas-personalizados": {
    introduction: "Quando planilhas e ferramentas prontas deixam lacunas na operação, um sistema sob medida pode reunir dados, permissões e tarefas em um único fluxo.",
    examples: ["Portais para clientes e equipes", "Gestão de cadastros, aprovações e rotinas", "Painéis de acompanhamento da operação"],
  },
  "apis-integracoes": {
    introduction: "Quando os dados ficam espalhados entre ferramentas, a integração reduz o trabalho de copiar informações e permite que cada sistema receba os dados de que precisa.",
    examples: ["Sincronização de cadastros e pedidos", "Integração com plataformas de pagamento", "APIs para conectar aplicações internas e serviços externos"],
  },
  "manutencao-software": {
    introduction: "Avaliamos o software em uso e priorizamos correções e melhorias de acordo com o impacto no negócio, considerando as dependências e os fluxos que a equipe usa hoje.",
    examples: ["Correção de problemas em aplicações existentes", "Melhorias de desempenho e atualização de dependências", "Novas funcionalidades e modernização gradual"],
  },
  "sites-institucionais": {
    introduction: "Apresente sua empresa, organize seus serviços e ajude quem já está pesquisando a chegar ao canal comercial certo.",
    examples: ["Apresentação de serviços e portfólio", "Páginas para diferentes públicos ou unidades", "Formulários e acesso aos canais de atendimento"],
  },
  "landing-pages": {
    introduction: "Crie uma página para uma campanha ou oferta específica, com conteúdo e chamadas alinhados à ação que o visitante precisa realizar.",
    examples: ["Captação de interessados para uma campanha", "Apresentação de um lançamento", "Inscrição em eventos ou demonstrações"],
  },
  "e-commerce": {
    introduction: "Organize a jornada de compra em torno do catálogo, das regras da operação e dos canais que sua empresa utiliza.",
    examples: ["Catálogo com categorias e variações", "Integração com pagamentos e ferramentas de gestão", "Acompanhamento de pedidos conforme o escopo"],
  },
};

export function servicePageHref(slug: string) {
  return Object.hasOwn(servicePages, slug) ? `/solucoes/${slug}` : undefined;
}
