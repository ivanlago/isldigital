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

Copie `.env.example` para `.env.local` e preencha `ISL_WHATSAPP_NUMBER` com o número comercial em formato internacional, apenas dígitos. Preencha também `ISL_CONTACT_EMAIL` com o endereço que recebe os pedidos de orçamento (também exibido no rodapé).

O formulário envia o pedido pelo servidor, via [Resend](https://resend.com), para `ISL_CONTACT_EMAIL`, com o e-mail do visitante como `reply-to` — sem abrir o aplicativo de e-mail do cliente. Para isso, configure no ambiente do servidor:

- `RESEND_API_KEY`: chave de API da conta Resend (somente no servidor, nunca no navegador).
- `RESEND_FROM_EMAIL`: remetente, por exemplo `ISL Digital <contato@isl.digital>`. O domínio do remetente precisa estar verificado no Resend (registros DNS publicados) para o envio ser aceito.

Sem `RESEND_API_KEY`, o formulário responde que o envio não está configurado e oferece WhatsApp/baixar resumo como alternativa. A aplicação não persiste os dados do formulário.

As capas de produtos são ilustrações tipográficas. Os links do portfólio são mantidos em src/content/site.ts. Revise as condições comerciais do Aggenda e o conteúdo aprovado antes da publicação. O domínio canônico configurado no código é `isl.digital`.

## Próximas fases

Páginas individuais, conteúdo editorial e legal, orçamento completo em etapas, persistência de leads, e-mail transacional, administração, analytics e implantação pertencem às próximas fases do briefing. A hospedagem, a configuração de `isl.digital` e `www.isl.digital` e alterações na GoDaddy aguardam autorização de publicação.
