@AGENTS.md

## Claude Code

- O `@AGENTS.md` acima é a fonte das regras do projeto. Mantenha as regras lá, não aqui.
- **Não** está importada a spec completa (para poupar contexto). Leia `docs/spec/aleflab-spec.md` e `docs/ROADMAP.md` **no início de cada fase** e sempre que tiver dúvida de escopo.
- Comece cada fase em **modo de plano** (plan mode): proponha o plano, espere aprovação, depois implemente.
- **Atribuição de IA em commits/PRs está desligada** em `.claude/settings.json` e proibida pelo `AGENTS.md` (seção 2). Não adicione `Co-Authored-By`, "Generated with Claude Code" nem links de sessão.
- Regras por caminho ficam em `.claude/rules/` e carregam sozinhas ao mexer nos arquivos correspondentes (hebraico em `src/content/`, MVVM em `src/features/`).
- Ao terminar uma fase: resuma o que foi feito, o que ficou pendente e as decisões que precisam de aprovação; marque os checkboxes no `docs/ROADMAP.md`.
