# Como publicar o AlefLab

O site é **estático**: `npm run build` gera a pasta `out/` (HTML, CSS, JS e fontes), sem servidor e sem variáveis de ambiente obrigatórias. Qualquer hospedagem de arquivos estáticos serve. O mesmo build funciona em todos os alvos abaixo; só muda onde a pasta `out/` é colocada.

> **Estado desta página:** os arquivos de Docker e Kubernetes (`Dockerfile`, `docker-compose.yml`, `deploy/`) foram escritos **mas ainda não foram executados**, e as receitas dos provedores ainda **não foram conferidas na documentação oficial** (regra do `AGENTS.md`, seção 1.3). Confira cada link antes de usar. Está registrado em `docs/content-todo.md`.

## Regra das rotas

O Next exporta cada rota como um arquivo `.html` (por exemplo `quiz/word-roles.html`). O servidor precisa abrir `/quiz/word-roles` como `quiz/word-roles.html`. A receita oficial para o Nginx está em <https://nextjs.org/docs/app/guides/static-exports> e foi usada em `deploy/nginx.conf`: `try_files $uri $uri.html $uri/ =404;`.

## Docker (Nginx, usuário sem privilégios)

```bash
docker build -t aleflab:latest .
docker run --rm -p 8080:8080 aleflab:latest   # http://localhost:8080
# ou: docker compose up --build
```

O contêiner usa `nginxinc/nginx-unprivileged` e escuta na porta 8080. Mantenha a versão do Node do `Dockerfile` igual à do `.nvmrc`.

## Kubernetes

Publique a imagem num registro, troque `image:` em `deploy/k8s/deployment.yaml` e o domínio em `deploy/k8s/ingress.yaml`, e aplique:

```bash
kubectl apply -f deploy/k8s/
```

Defina a `ingressClassName` do seu cluster no Ingress.

## Netlify

Comando de build `npm run build` e diretório de publicação `out`. Documentação: <https://docs.netlify.com/>. Não há `netlify.toml` no projeto de propósito (a regra do `AGENTS.md` proíbe arquivos de provedor); configure no painel.

## GitHub Pages, AWS (S3 + CloudFront), Google Cloud (Cloud Storage), Vercel

Todos aceitam publicar o conteúdo de `out/` como site estático. Se o site ficar num subcaminho (como `usuario.github.io/aleflab`), será preciso configurar `basePath` no `next.config.ts` e rever os links. Consulte a documentação oficial de cada serviço antes de usar.

## Configuração

Não há variáveis obrigatórias. `.env.example` lista as opcionais, se existirem.
