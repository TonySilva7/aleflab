# Roadmap do AlefLab

Siga a ordem. Cada fase começa com um plano e termina com os critérios de aceite atendidos **e com o checklist de revisão** (`docs/standards/engineering-standards.md`, seção 10) percorrido. Marque os checkboxes ao concluir. Detalhes de cada item: `docs/spec/aleflab-spec.md`.

## Fase 0: Pré-requisito (manual, feito pelo usuário)
- [x] Mover `_claude-setup/` para `.claude/` conforme `_claude-setup/LEIA-ME.md`
- [x] `git init` (se ainda não for um repositório) e conferir `git config user.name` / `user.email`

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
- [x] Model: `Card`, `CardProgress`, agendamento Leitner (5 caixas: 1, 2, 4, 8, 16 dias), relógio injetável
- [x] Baralhos "Vocabulário da aula" e "Conceitos" em `src/content`
- [x] ViewModel (virar, avaliar, fila do dia, estudar tudo) e View acessível por teclado
- [x] Testes de Model e ViewModel

**Aceite:** estudar um baralho, recarregar a página e ver o progresso e a fila do dia preservados.

## Fase 3: Quiz
- [x] Tipos: múltipla escolha, verdadeiro/falso, contar vogais, "divida a palavra"
- [x] Feedback imediato com explicação; nota final
- [x] "Meus erros" vira baralho de flash cards
- [x] Banco de questões da spec (seção 6.6)

**Aceite:** concluir um quiz, ver o gabarito explicado e encontrar os erros no baralho "Meus erros".

> **Escopo revisado em 2026-12-09 (D-030):** o AlefLab é um curso de hebraico bíblico em **4 níveis** (Alfabetização, Formação de palavras, Gramática bíblica, Leitura e interpretação). As fases 1 a 3 estão concluídas; as demais foram reorganizadas por nível. Conteúdo novo é rascunho com fonte citada (`docs/sources.md`) até a revisão humana (D-031).

## Fase 4: Currículo (ajuste do que existe, sem hebraico novo)
- [x] Model puro: `Level`, `Module`, `ContentStatus`, `Source` (spec §5) + testes
- [x] `src/content/curriculum`: os 4 níveis e os módulos; "Sílabas e guturais" (Nível 1) recebe os baralhos e o quiz atuais; "Leitura" (Nível 4) aparece como "em breve"
- [x] `Deck` e `Quiz` ligados a um módulo; **ids existentes preservados** (teste que trava os ids salvos no navegador)
- [x] Rotas: trilha dos 4 níveis na home; página de módulo (a home já agrupa por nível); `/quiz` vira lista e `/quiz/[quizId]`; `/flashcards` agrupado por módulo
- [x] Aviso visível de conteúdo em rascunho (por módulo)
- [x] Repensar `Card.kind` (letras, vogais e palavras têm hebraico na frente) sem quebrar dados salvos
- [x] Testar a fonte Cardo com o alfabeto completo e as formas finais (`/dev/hebrew`)
- [x] Linguagem simples para crianças e contexto bíblico nos textos da trilha

**Aceite:** a home mostra os 4 níveis; o conteúdo atual aparece no módulo "Sílabas e guturais"; quem já tem progresso salvo não perde nada.

## Fase 5: Nível 1, Alfabetização
- [x] Alfabeto: 22 letras, nomes, sons, ordem, formas finais (diferenciar letras parecidas ficou de fora: nenhuma fonte tratou do assunto)
- [x] Tipos de consoantes: guturais, begadkefat e outras classificações
- [x] Vogais (niqqud, shevá, hatefs) e marcadores (dagesh, mapik, maqef, sof pasuk, pontos do shin e do sin)
- [x] Lições, baralhos e quiz de cada módulo, com `source` e `status` em cada item
- [x] 4 fluxogramas dirigidos por dados (divisão silábica; shevá mudo × vocal; guturais; patach furtivo), da seção 4.4
- [x] Exemplos sempre da Bíblia Hebraica, com referência

**Aceite:** fluxogramas navegáveis por teclado e legíveis no celular; todo item novo marcado como rascunho e listado em `content-todo.md`.

## Fase 6: Nível 2, Formação de palavras
- [x] Vocabulário inicial (cerca de 100 palavras, por tema), com significados em pt-BR como rascunho
- [x] Artigo, marcador de objeto direto (אֵת), preposições (incluindo as inseparáveis), conjunções, gênero e número
- [x] Glossário pesquisável (spec 6.8 e novos termos)

## Fase 7: Nível 3, Gramática bíblica
- [x] Substantivos, verbos, raízes trilíteras e construções sintáticas (provavelmente dividida em duas fases ao planejar)

## Fase 8: Nível 4, Leitura e interpretação
- [x] Gênesis 1:14-15 com chaves liga/desliga (vogais, transliteração, tradução, destaques); painel por palavra; modo "ler primeiro sem ajuda, depois conferir"
- [x] Destaques estendidos às partículas dos módulos do Nível 2 (artigo, objeto direto, preposição, conjunção)
- [x] Análise palavra por palavra (raiz, forma, função) e mais passagens

**Aceite (leitura):** todos os destaques da tabela 6.4 da spec presentes e com rótulo/forma além da cor.

## Fase 9: Progresso (+ opcional)
- [x] Painel de progresso por nível e módulo (caixas, acertos, sequência de dias, pontos fracos)
- [x] Linha do tempo só com fatos da aula (6.7); demais fatos só com fonte citada (lição "Um pouco de história", D-072)
- [x] *Opcional:* divisor automático de sílabas — **decidido não fazer** (D-073): nada o usaria, porque as divisões são curadas à mão

## Fase 10: Acabamento e portabilidade
- [x] Acessibilidade e desempenho: contraste WCAG calculado nos dois temas (todos ≥ 4,5:1), varredura das 71 páginas (título, idioma, h1, nomes acessíveis, imagens, rótulos, alvos de toque) e carga leve. **A medição formal do Lighthouse (meta ≥ 95) precisa ser rodada por quem tiver a ferramenta** (`npx lighthouse <url> --form-factor=mobile`)
- [x] Verificar `output: "export"` e que nenhum recurso exige servidor (sem rotas de API, sem server actions, sem `cookies()`/`headers()`; o build exporta tudo em `out/`)
- [x] `Dockerfile` multi-stage (usuário não-root), `docker-compose.yml`, `deploy/k8s/` (Deployment, Service, Ingress)
- [x] `docs/deploy.md` com uma receita por alvo (Netlify, GitHub Pages, AWS, Google Cloud, Docker/K8s), conferida na documentação oficial em 10/12/2026 e com fontes (o `.env.example` não pôde ser editado: a única variável, `NEXT_PUBLIC_BASE_PATH`, está documentada no `deploy.md`)
- [x] Busca por nomes de provedor (`netlify`, `vercel`) no código-fonte fora de `docs/` não retorna nada
- [x] Remover a página temporária `/dev/hebrew` e configurar o fallback de rotas `.html` (D-018); favicon
- [x] README completo

**Aceite:** o mesmo build é servido por Nginx em contêiner e aceito pelo Netlify sem mudar o código. *Pendente de teste real: `docker compose up --build` (o Docker Desktop precisa estar aberto) e um deploy de teste no Netlify.*
