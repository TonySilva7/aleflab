# AlefLab: regras para agentes de código

AlefLab é um site didático (pt-BR) para estudar e praticar hebraico bíblico: flash cards com repetição espaçada, quizzes, leitura de versículos com camadas, fluxogramas e lições. Stack: Next.js (App Router) + TypeScript estrito + Tailwind CSS 4 + shadcn/ui, arquitetura **MVVM** por feature, sem backend.

> **O que construir** está em `docs/spec/aleflab-spec.md`. **Em que ordem** está em `docs/ROADMAP.md`. **Decisões já tomadas** estão em `docs/decisions.md`. Este arquivo diz **como trabalhar**.

## 1. Antes de escrever código

1. Leia `docs/spec/aleflab-spec.md` (inteiro, no início de cada fase), `docs/ROADMAP.md`, `docs/decisions.md`, **`docs/standards/engineering-standards.md`** (padrões de código obrigatórios) e, antes de escrever conteúdo, `docs/sources.md`.
2. Trabalhe **uma fase do ROADMAP por vez**. Comece cada fase com um plano curto (arquivos a criar/alterar, riscos, dúvidas). Só avance de fase com os critérios de aceite da fase atendidos.
3. **Documentação oficial primeiro.** Antes de usar qualquer comando, API ou convenção de Next.js, Tailwind, shadcn/ui, React Flow, Vitest, Docker, Kubernetes etc., consulte a documentação oficial da versão estável atual. Não responda nem implemente de memória: essas tecnologias mudam rápido. Anote em `docs/decisions.md` o que mudou em relação ao que a spec assume.
4. **Versões:** o projeto inicia com tudo na **versão estável mais recente** (Node.js em **LTS**; nada de beta/canary/RC), conferida na documentação oficial no momento do scaffolding e com compatibilidade verificada. Detalhes e procedimento: seção 1 da spec. Registre a tabela final em `docs/decisions.md`.
5. Se algo estiver ambíguo, escolha a opção mais simples, registre em `docs/decisions.md` e siga. Pergunte ao usuário apenas para decisões caras de desfazer, ou quando a spec mandar parar e perguntar.

## 2. Git: regras obrigatórias

- **Commits e PRs NÃO podem ter marcas de autoria de IA**, nem como prefixo nem como sufixo. Proibido em mensagens de commit, descrições de PR, títulos e branches:
  - trailers `Co-Authored-By:` (ou `Co-authored-by:`) com qualquer IA ou com "Claude"/"Anthropic";
  - linhas como "Generated with Claude Code", "🤖 Generated with…", links de sessão (`claude.ai/code/session_…`) e trailers do tipo `Claude-Session:`;
  - prefixos/sufixos como `[AI]`, `[claude]`, "by Claude".
  A autoria do commit é do usuário (configuração do `git config` dele). Se uma ferramenta ou hook adicionar essas marcas, remova-as antes de concluir o commit. `.claude/settings.json` já desliga a atribuição automática; não reative.
- **Conventional Commits** (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `build:`), assunto no imperativo e até ~72 caracteres, corpo opcional explicando o porquê. Escopo opcional por feature: `feat(flashcards): …`.
- Commits **pequenos e atômicos**; um assunto por commit. Não misture refatoração com funcionalidade.
- **Só faça commit quando o usuário pedir** (ou ao fechar uma fase, depois de passar nos checks e com o usuário de acordo). **Nunca** faça `git push`, `--force`, `reset --hard`, reescrita de histórico ou alteração de `git config` sem pedido explícito.
- Nunca commite segredos, `.env*` (exceto `.env.example`), `node_modules`, `.next`, `out`.

## 3. Arquitetura MVVM (resumo; detalhes na spec, seção 3)

```
src/
  app/            rotas finas e layouts
  features/<f>/   model/ (puro) · viewmodel/ (hooks) · view/ (componentes burros)
  shared/         ui (shadcn), components, lib (puro), infra (adaptadores)
  content/        dados estáticos tipados (baralhos, quizzes, versículos, lições)
```

- **Model:** TypeScript puro. **Sem** React, Next ou `window`. Regras de negócio e interfaces de repositório.
- **ViewModel:** hooks `useXxxViewModel`. Estado de tela + ações. **Sem JSX** e sem acesso direto a `localStorage` (usa repositório injetado).
- **View:** componentes **burros**. Sem regra de domínio e sem `localStorage`.
- **Infra:** implementa as interfaces do Model (ex.: `LocalStorageProgressRepository`, chaves com prefixo `aleflab:`).
- Dependência apenas **View → ViewModel → Model**. Imports no sentido contrário são erro; reforce com ESLint (`no-restricted-imports` ou equivalente).
- Componentes de servidor por padrão; `"use client"` só onde há interação.

## 4. Conteúdo em hebraico (regra crítica)

- **Conteúdo da aula (spec 6.1 a 6.8):** é a fonte para o que a aula cobre; copie exatamente.
- **Conteúdo dos níveis 1 a 4 além da aula (D-031):** só de **fontes públicas sérias registradas, com licença conferida, em `docs/sources.md`**, com a fonte citada em cada item (`source`). **Nunca de memória, nunca invente nem "corrija" hebraico, transliteração ou significado.** Todo item novo nasce `status: "rascunho"`, entra em `docs/content-todo.md` e só vira `"revisado"` depois de revisão humana; enquanto houver rascunho, o site avisa.
- **Linguagem e contexto:** qualquer criança deve entender (frases curtas, analogias, termo técnico sempre explicado). **O site se explica sozinho:** nada de "da aula", "como vimos" ou qualquer referência a material que a pessoa não tenha; os títulos e textos devem fazer sentido para quem chega pela primeira vez. O contexto é **sempre bíblico**: exemplos da Bíblia Hebraica com referência; nada de hebraico moderno.
- Copie o texto hebraico **exatamente** como está na spec, com todos os sinais. Não normalize (NFC/NFD), não reordene sinais e não remova pontuação sem testar contra os exemplos da spec.
- Conteúdo novo ou incerto: deixe `// TODO(conteúdo)` no código e registre em `docs/content-todo.md`. Tudo que for hebraico com niqqud precisa de revisão humana antes de publicar.
- Fatos históricos só com fonte confiável citada na página; sem fonte, não publique.
- Use sempre o componente `<Hebrew>` (`lang="he"`, `dir="rtl"`, `<bdi>` quando em linha). Não confie só em cor: destaques também com sublinhado/forma/rótulo.

## 5. Portabilidade de deploy

O projeto deve ser **compatível com Netlify** mas **independente de provedor**: precisa poder rodar em AWS, Google Cloud, GitHub Pages, Vercel ou self-hosted (Docker/Kubernetes). Portanto:

- **Proibido** no código-fonte: SDKs/pacotes de provedor (`@netlify/*`, `@vercel/*`…), `netlify.toml`, `vercel.json` e variáveis específicas de plataforma.
- Projete para **exportação estática** (`output: "export"`). Se um recurso exigir servidor, **pare e pergunte**.
- Configuração por variáveis de ambiente (`.env.example`, sem segredos).

## 6. Qualidade (definition of done)

Uma tarefa só está pronta quando:

1. `tsc --noEmit`, lint e testes passam; `build` passa. O **checklist de revisão** (seção 10 de `docs/standards/engineering-standards.md`) foi percorrido.
2. Model e ViewModel novos têm testes unitários (Vitest; `renderHook` para ViewModels).
3. Sem `any`, sem `@ts-ignore` injustificado, sem `console.log` esquecido.
4. Acessibilidade básica: teclado, foco visível, `aria-*`, contraste AA.
5. Documentação atualizada (README, `docs/decisions.md`, `docs/content-todo.md`, checkboxes do `docs/ROADMAP.md`).

Comandos (gerenciador de pacotes: **npm**, decisão D-010; Node conforme `.nvmrc`, rode `nvm use` antes):

```
npm run dev           # servidor de desenvolvimento
npm run lint          # ESLint (inclui as fronteiras MVVM e proibição de ciclos)
npm run typecheck     # next typegen && tsc --noEmit
npm test              # Vitest, execução única (inclui o teste das regras de fronteira)
npm run test:watch    # Vitest em modo observação
npm run build         # build de produção; exporta o site estático em out/
npm run format        # Prettier (não toca em docs/, *.md nem em src/content/)
npm run format:check
```

## 7. Padrões de engenharia (resumo; detalhes em `docs/standards/engineering-standards.md`)

O código deve ser escrito como por um especialista e ser **legível e manutenível por qualquer desenvolvedor humano**, sem depender de quem o escreveu.

- **Clean Code:** nomes que revelam intenção (linguagem do domínio, em inglês); funções pequenas com uma responsabilidade, retorno antecipado, poucos parâmetros; comentários explicam o *porquê*; sem números/strings mágicos, sem código morto ou comentado.
- **SOLID** aplicado ao MVVM: responsabilidade única por módulo; extensão por dados e composição; interfaces pequenas; **dependências injetadas** (repositórios, relógio, aleatoriedade); implementações substituíveis.
- **Padrões de projeto só com problema real:** Repository, Adapter, Strategy, Factory/Builder, Registry. **Proibido** superengenharia: sem abstração, camada ou padrão sem uso concreto (KISS, YAGNI, DRY com regra de três).
- **TypeScript rigoroso:** `strict`, sem `any`, uniões discriminadas, `readonly`, validação nas bordas; erros esperados como valores.
- **React/Next:** componentes e hooks puros, sem `useEffect` desnecessário, estado derivado não vira estado, `"use client"` só nas folhas interativas.
- **Testes** de comportamento, determinísticos (AAA), com builders; bug corrigido ganha teste.
- Em caso de dúvida entre "esperto" e "óbvio", escolha o **óbvio**.

## 8. Convenções gerais

- Código (identificadores, comentários, mensagens de commit) em **inglês**; interface do usuário e documentação em **português do Brasil**.
- Dependências novas: só com justificativa em `docs/decisions.md` (por que, alternativa leve, impacto no bundle).
- Prefira propriedades lógicas do Tailwind (`ms-`, `me-`, `ps-`, `pe-`, `text-start`) para o layout poder espelhar.
- Se este arquivo e a spec divergirem sobre **processo**, vale este arquivo; sobre **produto/conteúdo**, vale a spec. Registre a divergência em `docs/decisions.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
