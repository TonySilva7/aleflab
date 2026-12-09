# AlefLab

Site didático para estudar e praticar hebraico bíblico: flash cards com repetição espaçada, quizzes, leitura de versículos com camadas, fluxogramas e lições. Interface em pt-BR.

**Status:** pré-desenvolvimento. O projeto foi estruturado para ser desenvolvido pelo Claude Code seguindo a spec e o roadmap. O README final será escrito na Fase 7.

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
| `.claude/settings.json` | Configuração compartilhada do Claude Code (sem atribuição de IA em commits/PRs) |
| `.claude/rules/` | Regras que carregam por caminho (hebraico, MVVM) |

## Stack
Next.js (App Router) · TypeScript · Tailwind CSS 4 · shadcn/ui · MVVM · deploy portátil (compatível com Netlify, Docker/Kubernetes etc.).

## Como começar o desenvolvimento
0. **Passo único:** mova a configuração do Claude Code para o lugar certo, conforme `_claude-setup/LEIA-ME.md` (inclui o `settings.json` que desliga a atribuição de IA em commits).
1. Abra o Claude Code na raiz deste diretório.
2. Peça: "Comece a Fase 1 do `docs/ROADMAP.md`, em modo de plano."
3. Revise o plano, aprove e acompanhe os commits (sem marcas de IA).
