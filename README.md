# AlefLab

Curso didático de **hebraico bíblico** em 4 níveis (Alfabetização, Formação de palavras, Gramática bíblica, Leitura e interpretação), pensado para que qualquer criança entenda: lições, flash cards com repetição espaçada, quizzes, fluxogramas e leitura de versículos com camadas. Contexto sempre bíblico. Interface em pt-BR.

**Status:** escopo ampliado para 4 níveis (decisão D-030). Fases 1 a 8 concluídas (Fundação, Flash cards, Quiz, Currículo e os Níveis 1 a 4); a Fase 9 (Progresso) é a próxima; as próximas fases seguem o `docs/ROADMAP.md`. O README final será escrito na Fase 7.

## Onde está cada coisa

| Arquivo | Para quê |
|---|---|
| `AGENTS.md` | Regras de trabalho (git, arquitetura, qualidade, conteúdo) |
| `CLAUDE.md` | Importa o `AGENTS.md` e traz orientações específicas do Claude Code |
| `docs/spec/aleflab-spec.md` | Especificação do produto (o que construir) |
| `docs/ROADMAP.md` | Fases e checklists |
| `docs/standards/engineering-standards.md` | Padrões de código (clean code, SOLID, testes, React/Next) e checklist de revisão |
| `docs/decisions.md` | Registro de decisões |
| `docs/content-todo.md` | Conteúdo que precisa de revisão humana |
| `docs/sources.md` | Fontes públicas e licenças do conteúdo (todo conteúdo novo é rascunho com fonte citada) |
| `.claude/settings.json` | Configuração compartilhada do Claude Code (sem atribuição de IA em commits/PRs) |
| `.claude/rules/` | Regras que carregam por caminho (hebraico, MVVM) |

## Como rodar
Requer o Node da `.nvmrc` (`nvm use`) e npm.

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm test && npm run build
```

O `build` exporta o site estático em `out/` (`output: "export"`). Todos os comandos estão em `AGENTS.md`, seção 6.

## Versões instaladas
Node 26.15.0 (LTS) · Next.js 16.5.1 · React 19.3.1 · TypeScript 6.0.3 · Tailwind CSS 4.3.5 · shadcn/ui CLI 4.24.1 · Vitest 5.1.2 · ESLint 10.16.0. Tabela completa, com fontes e desvios: `docs/decisions.md`.

## O que já funciona
- **Trilha** (`/`): os 4 níveis e os 18 módulos. O **Nível 1 (Alfabetização)** está completo (rascunho): Alfabeto, Tipos de consoantes, Vogais, Marcadores e Sílabas e guturais, cada um com lição, baralhos, quiz e (nas sílabas) 4 fluxogramas. O **Nível 2 (Formação de palavras)** também tem conteúdo (rascunho): vocabulário de 100 palavras por tema, artigo, marcador de objeto direto, preposições, conjunções e gênero e número, com exemplos reais de Gênesis. O **Nível 3 (Gramática bíblica)** também: substantivos (absoluto e construto), verbos (família e forma), raízes e como as frases se montam, tudo analisado a partir de Gênesis 1. O **Nível 4 (Leitura e interpretação)** tem a leitura de Gênesis com camadas (ler sem ajuda e depois conferir, com transliteração, significados, destaques e tradução), o painel de análise por palavra e mais duas passagens (`/leitura/<id>`). Todos os 18 módulos têm conteúdo. O **glossário** (`/glossario`) tem busca. Cada módulo tem uma página (`/modulos/<id>`).
- **Flash cards** (`/flashcards`): dois baralhos ("Primeiras palavras" e "Conceitos"), repetição espaçada Leitner de 5 caixas, fila do dia e "estudar tudo". O progresso fica no navegador (`localStorage`, chave `aleflab:progress`). Teclado: clique, Espaço ou Enter viram o cartão; as teclas 1 a 4 avaliam (Errei, Difícil, Acertei, Fácil).
- **Quiz** (`/quiz` lista os quizzes; `/quiz/lesson` abre o de sílabas e guturais): 22 questões (múltipla escolha, verdadeiro/falso, "divida a palavra" e "contar vogais") com feedback imediato e nota. As perguntas que você errar viram cartões do baralho **Meus erros** (`/flashcards/meus-erros`), guardados no navegador (`aleflab:mistakes`).

## Estrutura MVVM
```
src/app/                        rotas finas e layout
src/features/<feature>/         model/ (puro) · viewmodel/ (hooks) · view/ (componentes burros)
src/shared/{ui,components,lib}  shadcn, <Hebrew>, utilitários puros
src/shared/infra/               adaptadores (ex.: LocalStorageProgressRepository)
src/content/                    dados estáticos tipados (hebraico copiado da spec)
```
As fronteiras são reforçadas pelo ESLint (`eslint/boundaries.mjs`) e testadas em `eslint/boundaries.test.ts`.

## Fonte hebraica
**Cardo** (OFL, via `next/font/google`), de aparência de edição impressa da Bíblia Hebraica, testada com as palavras e versículos da spec na rota temporária `/dev/hebrew`. Escolha e alternativas: D-014 em `docs/decisions.md`.

| Desktop | Mobile (390 px) |
|---|---|
| ![Texto hebraico com niqqud, desktop](docs/images/hebrew-font-desktop.png) | ![Texto hebraico com niqqud, mobile](docs/images/hebrew-font-mobile.png) |

Revisão humana do hebraico pendente: `docs/content-todo.md`.

## Stack
Next.js (App Router) · TypeScript · Tailwind CSS 4 · shadcn/ui · MVVM · deploy portátil (compatível com Netlify, Docker/Kubernetes etc.).

## Como continuar o desenvolvimento
1. Abra o Claude Code na raiz deste diretório.
2. Peça: "Comece a Fase 1 do `docs/ROADMAP.md`, em modo de plano."
3. Revise o plano, aprove e acompanhe os commits (sem marcas de IA).
