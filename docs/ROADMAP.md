# Roadmap do AlefLab

Siga a ordem. Cada fase começa com um plano e termina com os critérios de aceite atendidos **e com o checklist de revisão** (`docs/standards/engineering-standards.md`, seção 10) percorrido. Marque os checkboxes ao concluir. Detalhes de cada item: `docs/spec/aleflab-spec.md`.

## Fase 0: Pré-requisito (manual, feito pelo usuário)
- [ ] Mover `_claude-setup/` para `.claude/` conforme `_claude-setup/LEIA-ME.md`
- [ ] `git init` (se ainda não for um repositório) e conferir `git config user.name` / `user.email`

## Fase 1: Fundação
- [x] **Levantar versões:** estável mais recente de cada tecnologia (Node.js em LTS), conferindo a documentação/release oficial e a compatibilidade entre elas; registrar a tabela em `docs/decisions.md`; criar `.nvmrc` e `engines`
- [x] Gerar o projeto Next.js (App Router, TypeScript, Tailwind 4) em diretório temporário e **mesclar** na raiz sem sobrescrever `AGENTS.md`, `CLAUDE.md`, `.claude/` e `docs/`. Seguir a documentação oficial de cada ferramenta.
- [x] shadcn/ui inicializado (componentes em `src/shared/ui`)
- [x] Layout base, tema claro/escuro, nome "AlefLab" em metadata, cabeçalho e `package.json`
- [x] Componente `<Hebrew>` (`lang="he"`, `dir="rtl"`, modo em linha com `<bdi>`)
- [x] Fonte com suporte a niqqud escolhida e **testada com os textos da spec** (registrar escolha em `decisions.md`)
- [x] Estrutura MVVM (`src/features`, `src/shared`, `src/content`) e regras de fronteira no ESLint
- [x] `ProgressRepository` (interface no Model) + implementação `localStorage` (prefixo `aleflab:`)
- [x] Scripts `dev`, `lint`, `typecheck`, `test`, `build`; **preencher a seção 6 do `AGENTS.md`**
- [x] Reforço dos padrões (`docs/standards/engineering-standards.md`, seção 9): TS `strict`, ESLint/Biome com regras de React/Hooks/Next, limites de complexidade/tamanho como avisos, proibição de ciclos e de imports que violem MVVM, formatador automático
- [x] Vitest + Testing Library configurados

**Aceite:** build/lint/typecheck/teste passam; o texto hebraico de exemplo renderiza idêntico à spec em desktop e mobile.

## Fase 2: Flash cards
- [ ] Model: `Card`, `CardProgress`, agendamento Leitner (5 caixas: 1, 2, 4, 8, 16 dias), relógio injetável
- [ ] Baralhos "Vocabulário da aula" e "Conceitos" em `src/content`
- [ ] ViewModel (virar, avaliar, fila do dia, estudar tudo) e View acessível por teclado
- [ ] Testes de Model e ViewModel

**Aceite:** estudar um baralho, recarregar a página e ver o progresso e a fila do dia preservados.

## Fase 3: Quiz
- [ ] Tipos: múltipla escolha, verdadeiro/falso, contar vogais, "divida a palavra"
- [ ] Feedback imediato com explicação; nota final
- [ ] "Meus erros" vira baralho de flash cards
- [ ] Banco de questões da spec (seção 6.6)

**Aceite:** concluir um quiz, ver o gabarito explicado e encontrar os erros no baralho "Meus erros".

## Fase 4: Leitura de Gênesis 1:14-15
- [ ] Versículos com chaves liga/desliga: vogais, transliteração, tradução, destaques
- [ ] Painel por palavra (leitura, divisão silábica, "o que observar")
- [ ] Modo "ler primeiro sem ajuda, depois conferir"

**Aceite:** todos os destaques da tabela 6.4 da spec presentes e com rótulo/forma além da cor.

## Fase 5: Fluxogramas, lições e glossário
- [ ] 4 fluxogramas dirigidos por dados (divisão silábica; shevá mudo × vocal; guturais; patach furtivo)
- [ ] Páginas de lição (seções 6.1 a 6.3) e glossário pesquisável (6.8)

**Aceite:** fluxogramas navegáveis por teclado e legíveis no celular.

## Fase 6: Progresso e história (+ opcional)
- [ ] Painel de progresso (caixas, acertos, sequência de dias, pontos fracos)
- [ ] Linha do tempo só com fatos da aula (6.7); demais fatos só com fonte citada
- [ ] *Opcional:* divisor automático de sílabas, validado contra a tabela 6.1 (dados curados vencem)

## Fase 7: Acabamento e portabilidade
- [ ] Acessibilidade (Lighthouse mobile ≥ 95) e desempenho
- [ ] Verificar `output: "export"` e que nenhum recurso exige servidor
- [ ] `Dockerfile` multi-stage (usuário não-root), `docker-compose.yml`, `deploy/k8s/` (Deployment, Service, Ingress)
- [ ] `.env.example` e `docs/deploy.md` com uma receita por alvo (Netlify, GitHub Pages, AWS, Google Cloud, Docker/K8s), cada uma conferida na documentação oficial e com fontes
- [ ] Busca por nomes de provedor (`netlify`, `vercel`) no código-fonte fora de `docs/` não retorna nada
- [ ] README completo

**Aceite:** o mesmo build é servido por Nginx em contêiner e aceito pelo Netlify sem mudar o código.
