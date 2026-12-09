# Registro de decisões

Formato: `D-NNN · data · título`, depois **Contexto**, **Decisão**, **Consequências**. Decisões novas vão no fim; não apague as antigas (marque como *substituída por D-XXX*).

## Decisões iniciais (tomadas antes do desenvolvimento)

### D-001 · MVVM por feature
**Decisão:** cada feature tem `model/`, `viewmodel/` e `view/`; fronteiras reforçadas por lint. **Consequência:** Model e ViewModel testáveis sem DOM; trocar persistência não toca em Model/View.

### D-002 · Repetição espaçada com Leitner (5 caixas)
**Decisão:** intervalos de 1, 2, 4, 8 e 16 dias; errar volta à caixa 1, acertar sobe uma caixa. **Motivo:** simples de implementar e testar. Pode ser trocada por outro algoritmo mudando só o Model.

### D-003 · Divisão silábica curada à mão no MVP
**Decisão:** as divisões vêm dos dados revisados (spec 6.1). Um divisor automático é opcional (Fase 6) e nunca sobrescreve os dados curados. **Motivo:** risco de erro em hebraico com niqqud.

### D-004 · Deploy portátil, compatível com Netlify
**Decisão:** projeto independente de provedor, projetado para exportação estática, com Dockerfile e manifestos K8s. **Proibido** SDKs/arquivos de configuração de provedor no código-fonte.

### D-005 · Idiomas
**Decisão:** código, comentários e commits em inglês; interface e documentação em pt-BR. *(Padrão inicial; o usuário pode mudar.)*

### D-006 · Sem atribuição de IA em commits/PRs
**Decisão:** nenhum `Co-Authored-By`, "Generated with…" ou link de sessão; `.claude/settings.json` desliga a atribuição automática e o `AGENTS.md` proíbe.

### D-007 · Padrões de engenharia obrigatórios
**Decisão:** clean code, SOLID e padrões de projeto aplicáveis, sem superengenharia, conforme `docs/standards/engineering-standards.md`; reforçados por lint/TS estrito. **Meta:** código legível e manutenível por qualquer desenvolvedor humano.

### D-008 · Política de versões
**Decisão:** iniciar com a versão estável mais recente de cada tecnologia; Node.js em LTS; sem pré-lançamentos. Em caso de incompatibilidade, usar a mais recente estável compatível e registrar o motivo. Lockfile versionado.

## Decisões durante o desenvolvimento

### Tabela de versões (preencher na Fase 1)
| Tecnologia | Versão | Fonte consultada | Observação |
|---|---|---|---|
| Node.js (LTS) | | | |
| Next.js | | | |
| React | | | |
| TypeScript | | | |
| Tailwind CSS | | | |
| shadcn/ui (CLI) | | | |
| Vitest | | | |

*(acrescente abaixo: biblioteca de fluxogramas, fonte hebraica, versões instaladas, desvios da spec, dependências novas etc.)*
