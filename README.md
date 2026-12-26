Este é um projeto [Next.js](https://nextjs.org) criado com o [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Primeiros passos

Primeiro, inicie o servidor de desenvolvimento:

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
# ou
bun dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador para ver o resultado.

Para começar a editar a página, altere o arquivo `app/page.js`. Ela é atualizada automaticamente conforme você edita.

Este projeto usa o [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) para otimizar e carregar automaticamente a [Geist](https://vercel.com/font), uma família de fontes da Vercel.

## Renderização

O projeto usa o App Router, o modelo atual do Next.js, em que `getStaticProps` e `getServerSideProps` não existem. Os equivalentes são:

| Tipo | No Pages Router | Neste projeto |
|---|---|---|
| SSG | `getStaticProps` e `getStaticPaths` | `app/noticia/[slug]/page.js`, com `generateStaticParams` |
| SSR | `getServerSideProps` | `app/perfil/page.js`, que lê o cookie de sessão a cada acesso |
| ISR | `getStaticProps` com `revalidate` | `app/page.js`, com `"use cache"` e `cacheLife({ revalidate: 60 })` em `lib/comentarios.js` |

## Banco de dados

O Firebase Authentication guarda as senhas e confere o login. O Firestore guarda o resto:

- `usuarios/{id}`: nome, e-mail e data de criação da conta, salvos a cada login.
- `noticias/{slug}/comentarios`: comentários de cada notícia.
- `mensagens`: mensagens do formulário de contato.

## Variáveis de ambiente

No `.env.local` e na Vercel. As seis `NEXT_PUBLIC_FIREBASE_*` vêm da configuração do app Web no Firebase. As outras duas vêm do arquivo JSON gerado em **Configurações do projeto → Contas de serviço → Gerar nova chave privada**:

```bash
FIREBASE_CLIENT_EMAIL=   # client_email
FIREBASE_PRIVATE_KEY=""  # private_key, entre aspas aqui e sem aspas na Vercel
```

Essas duas dão acesso total ao projeto Firebase: nunca as envie ao Git nem use o prefixo `NEXT_PUBLIC_`.

O `npm run build` também precisa delas: a home conta os comentários no Firestore ao ser gerada.

## Saiba mais

Para saber mais sobre o Next.js, consulte (em inglês):

- [Documentação do Next.js](https://nextjs.org/docs): recursos e API do Next.js.
- [Learn Next.js](https://nextjs.org/learn): tutorial interativo de Next.js.

Você também pode visitar o [repositório do Next.js no GitHub](https://github.com/vercel/next.js). Sugestões e contribuições são bem-vindas!

## Deploy na Vercel

A forma mais fácil de publicar um projeto Next.js é usar a [plataforma da Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme), criadora do Next.js.

Veja mais detalhes na [documentação de deploy do Next.js](https://nextjs.org/docs/app/building-your-application/deploying).
