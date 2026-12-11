# ISL Digital

Website institucional em português do Brasil, desenvolvido com Next.js App Router, React, TypeScript strict, Tailwind CSS e Lucide.

## Desenvolvimento

Requisitos de ambiente e instalação seguem a [documentação oficial do Next.js](https://nextjs.org/docs/app/getting-started/installation).

```powershell
npm ci
npm run dev
```

Acesse http://localhost:3000. Rode `npm run lint` e `npm run build` para validar.

- `src/app/` contém as rotas públicas, os estilos e os metadados básicos.
- `src/content/site.ts` concentra os serviços, as condições comerciais fornecidas para o Aggenda e as seções da home.
- `src/components/` contém a navegação e o formulário interativo.

## Canal comercial

Copie `.env.example` para `.env.local` e preencha `ISL_WHATSAPP_NUMBER` com o número comercial em formato internacional, apenas dígitos. Preencha também ISL_CONTACT_EMAIL com o endereço comercial para exibi-lo no rodapé e disponibilizar o encaminhamento do orçamento pelo aplicativo de e-mail. Reinicie o servidor de desenvolvimento ou execute um novo build. O formulário prepara o resumo no navegador e, com o canal configurado, oferece o encaminhamento ao WhatsApp. O resumo também pode ser baixado. A aplicação não persiste dados nem envia e-mails nesta etapa.

As capas de produtos são ilustrações tipográficas. Os links do portfólio são mantidos em src/content/site.ts. Revise as condições comerciais do Aggenda e o conteúdo aprovado antes da publicação. O domínio canônico configurado no código é `isl.digital`.

## Próximas fases

Páginas individuais, conteúdo editorial e legal, orçamento completo em etapas, persistência de leads, e-mail transacional, administração, analytics e implantação pertencem às próximas fases do briefing. A hospedagem, a configuração de `isl.digital` e `www.isl.digital` e alterações na GoDaddy aguardam autorização de publicação.
