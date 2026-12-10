# Como publicar o AlefLab

O site é **estático**: `npm run build` gera a pasta `out/` (HTML, CSS, JS, fontes e imagens), sem servidor. Qualquer hospedagem de arquivos estáticos serve, e o mesmo build vale para todos os destinos abaixo.

> Conferido na documentação oficial em 10/12/2026 (as páginas estão em cada seção). Os painéis dos provedores mudam; se um nome de menu for diferente, procure pela mesma função. O que **não** foi executado neste computador está marcado como "não testado".

## Como as rotas são exportadas (importante)

`next.config.ts` usa `trailingSlash: true`: cada rota vira uma **pasta com `index.html`** (`/quiz/dagesh/` é `quiz/dagesh/index.html`). Foi escolhido porque é a forma que todo serviço de hospedagem entende sem regra de reescrita. A conferência da documentação mostrou que **S3, CloudFront e Cloud Storage não mapeiam `/quiz/foo` para `quiz/foo.html`**, e que o Netlify só documenta a forma de pasta. Os endereços do site terminam com `/`.

## Variáveis de ambiente

| Variável | Para quê | Padrão |
|---|---|---|
| `NEXT_PUBLIC_BASE_PATH` | Subcaminho em que o site é servido, por exemplo `/aleflab` no GitHub Pages (`usuario.github.io/aleflab`). Precisa estar definida **na hora do build**. | vazio (raiz do domínio) |

Exemplo: `NEXT_PUBLIC_BASE_PATH=/aleflab npm run build`. Conferido: com ela, os recursos (`/_next`), os links e as imagens das palavras saem com o prefixo.

## Netlify (recomendado)

Fonte: <https://docs.netlify.com/build/configure-builds/overview/> e <https://docs.netlify.com/build/configure-builds/manage-dependencies/>.

1. Conecte o repositório (Add new project). Comando de build: `npm run build`. Diretório de publicação: `out`. Base directory em branco.
2. **Node:** o Netlify respeita o `.nvmrc` do repositório (o projeto já tem). Também dá para definir a variável `NODE_VERSION` nas variáveis de ambiente do site. Não use `netlify.toml` (as regras do projeto proíbem arquivos de provedor).
3. **Teste manual sem Git:** arraste a pasta `out` em <https://app.netlify.com/drop> (<https://docs.netlify.com/deploy/create-deploys/>).
4. Páginas `404.html` na raiz de `out` são usadas automaticamente como página de erro.
5. **Plano gratuito (página de planos de 8/12/2026):** 300 créditos por mês com limite rígido; um deploy de produção custa 15 créditos, tráfego 20 créditos por GB. Se o limite estourar, os sites ficam pausados. Veja a página atual antes de decidir: <https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/>.
6. Não testado: o deploy real.

## GitHub Pages

Fontes: <https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages>, <https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits>, <https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath>.

1. Em Settings > Pages, escolha **GitHub Actions** como fonte.
2. Um site de projeto fica em `usuario.github.io/repositorio`, então o build precisa de `NEXT_PUBLIC_BASE_PATH=/repositorio`. Com domínio próprio ou repositório `usuario.github.io`, deixe vazio.
3. O workflow usa `actions/configure-pages`, `actions/upload-pages-artifact` (com `path: out`) e `actions/deploy-pages`; o job de deploy precisa das permissões `pages: write` e `id-token: write` e do ambiente `github-pages`. O Next.js tem um modelo oficial: <https://github.com/nextjs/deploy-github-pages> (não lido).
4. A documentação não diz se o arquivo `.nojekyll` é necessário para a pasta `_next` num deploy por Actions. Se algo em `_next` der 404, ponha um arquivo vazio `public/.nojekyll`.
5. Limites: site de até 1 GB, cerca de 100 GB de tráfego por mês (limite "suave"), não serve para transações comerciais. Não testado: o deploy real.

## AWS (S3 + CloudFront)

Fontes: <https://docs.aws.amazon.com/AmazonS3/latest/userguide/IndexDocumentSupport.html>, <https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html>, <https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html>.

1. Crie um bucket, envie o conteúdo de `out/` e ative a hospedagem de site estático, com documento de índice `index.html` e de erro `404.html` (os nomes diferenciam maiúsculas de minúsculas).
2. O endereço de site do S3 **não tem HTTPS**; para HTTPS e domínio próprio, ponha o CloudFront na frente. A AWS também recomenda o Amplify Hosting para isso.
3. O S3 serve `pasta/` com o `index.html` de dentro, e é por isso que o site usa `trailingSlash`. O CloudFront aplica o "objeto raiz padrão" só à raiz do site: para `/quiz/dagesh/` funcionar com uma origem S3 comum (não o endereço de site), é preciso uma regra de reescrita (CloudFront Function) que acrescente `index.html`. Isso **não** foi confirmado nas páginas lidas; confira antes de usar a origem pelo endereço de site do S3, que não precisa dessa regra.
4. Não testado.

## Google Cloud (Cloud Storage)

Fonte: <https://cloud.google.com/storage/docs/hosting-static-website> (agora em docs.cloud.google.com).

1. Envie `out/` para um bucket e torne-o público (papel `roles/storage.objectViewer` para `allUsers`).
2. Defina a página principal e a de erro: `gcloud storage buckets update gs://BUCKET --web-main-page-suffix=index.html --web-error-page=404.html`.
3. Para HTTPS com domínio próprio, o Cloud Storage sozinho não basta: use um balanceador de carga com certificado gerenciado (e, se quiser, Cloud CDN).
4. A página não descreve reescrita de URL; por isso `trailingSlash`. Não testado.

## Docker e Kubernetes (hospedagem própria)

- `Dockerfile`: constrói o site com Node e serve com `nginxinc/nginx-unprivileged` (usuário sem privilégios, porta 8080). Mantenha o Node igual ao do `.nvmrc`.
- `deploy/nginx.conf`: `try_files $uri $uri.html $uri/ =404;` (recomendada pelo guia de exportação estática do Next.js; serve as pastas com `index.html` e também arquivos `.html` soltos), cache longo em `/_next/static/` e `404.html` como página de erro.
- A imagem serve o site na **raiz** do domínio (o `Dockerfile` não repassa `NEXT_PUBLIC_BASE_PATH`).
- `docker compose up --build` serve em <http://localhost:8080>.
- `deploy/k8s/`: `Deployment`, `Service` e `Ingress`. Troque a imagem e o domínio e defina a `ingressClassName` do seu cluster.
- Veja em `docs/decisions.md` (D-061, D-070) o estado do teste destes arquivos.

## Antes de publicar

1. `npm run typecheck`, `npm run lint`, `npm test` e `npm run build` passando.
2. Abra o site publicado no celular: trilha, um baralho, um quiz, `/progresso`.
3. Confira o rodapé (crédito do Twemoji, exigido pela licença) e a ausência de avisos de rascunho.
