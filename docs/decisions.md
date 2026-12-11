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

### Tabela de versões (Fase 1, levantada em 2026-12-09)
Versões instaladas, todas **exatas** em `package.json` e travadas por `package-lock.json`. "Registro npm" = `dist-tags.latest` do pacote (exclui canary/next/rc).

| Tecnologia | Versão | Fonte consultada | Observação |
|---|---|---|---|
| Node.js (LTS) | 26.15.0 ("Lithium") | nodejs.org/dist/index.json; nodejs.org/en/about/previous-releases | Latest LTS. `.nvmrc` = 26.15.0; `engines.node` = `^26.15.0`. Ver D-009. |
| npm | 11.21.3 | vem com o Node 26.15.0 | Gerenciador de pacotes, ver D-010. |
| Next.js | 16.5.1 | registro npm; nextjs.org/docs (installation, static-exports, eslint) | Exige Node ≥ 20.9. `next lint` não existe mais; `next build` não roda lint. |
| React / React DOM | 19.3.1 | registro npm | Atende o peer do Next (`^19.0.0`). |
| TypeScript | 6.0.3 | registro npm | A `latest` é 7.0.2, **incompatível** com os plugins de lint. Ver D-011. |
| Tailwind CSS | 4.3.5 | registro npm; tailwindcss.com/docs/installation/framework-guides/nextjs (v4.3) | CSS-first, sem `tailwind.config.js`. Loader: ver D-012. |
| shadcn/ui (CLI) | 4.24.1 | registro npm; ui.shadcn.com/docs (installation/next, components-json, cli) | Estilo `base-nova` (Base UI), ver D-013. |
| Vitest | 5.1.2 | registro npm; vitest.dev/guide; nextjs.org/docs/app/guides/testing/vitest | Exige Vite ≥ 6.4 e Node ≥ 22.12. |
| Vite | 8.4.2 | registro npm | Requerido por `@vitejs/plugin-react` 6.3.1. |
| jsdom | 31.0.1 | registro npm | Exige Node `^24.15` ou `>=26`. |
| Testing Library | react 16.3.3 · dom 10.4.2 · jest-dom 8.0.0 · user-event 14.6.14 | registro npm | jest-dom 8 exige `vitest >=5`. |
| ESLint | 10.16.0 | registro npm; nextjs.org/docs (eslint) | `eslint-config-next` 16.5.1 e `typescript-eslint` aceitam a 10; `lint` passa. |
| Prettier | 3.10.2 (+ `prettier-plugin-tailwindcss` 0.8.1) | registro npm | |
| next-themes | 0.4.6 | ui.shadcn.com/docs/dark-mode/next | Tema claro/escuro, ver D-013. |

Levantadas, mas **não instaladas** (sem uso na Fase 1): `@xyflow/react` 13.0.3 (Fase 5) e `zustand` 5.1.0 (só se houver estado compartilhado). Versões vindas apenas do registro npm; a documentação delas deve ser conferida quando entrarem.

## Decisões da Fase 1

### D-009 · Node.js 26 LTS
**Contexto:** a política (D-008) pede a LTS mais recente; o Node 26.15.0 é a "Latest LTS". **Decisão:** usar o 26 (o usuário já o instalou). **Consequências:** o Next só exige ≥ 20.9; Vitest 5 e jsdom 31 exigem Node 24.15+ ou 26, atendidos. O `Dockerfile` (Fase 7) deve usar a mesma versão.

### D-010 · npm em vez de pnpm
**Contexto:** a spec prefere pnpm "se indisponível, npm"; o pnpm não estava instalado e o usuário escolheu npm. **Decisão:** npm, com `package-lock.json`. **Consequência:** `AGENTS.md` seção 6 lista comandos `npm`. Trocar para pnpm no futuro é barato (sem scripts específicos).

### D-011 · TypeScript 6.0.3 em vez da 7.0.2
**Contexto:** a `latest` do TypeScript é 7.0.2, mas `eslint-config-next` e `typescript-eslint` declaram `typescript <6.1.0`. **Decisão:** 6.0.3, a estável mais recente compatível (regra do passo 3 da política, spec §1). **Reavaliar** quando os plugins aceitarem a 7.

### D-012 · Tailwind via `@tailwindcss/turbopack`
**Contexto:** tailwindcss.com documenta `@tailwindcss/postcss`; a documentação do Next 16.5.1 (`node_modules/next/dist/docs/app/getting-started/css.md`) e o `create-next-app` usam o loader `@tailwindcss/turbopack`. **Decisão:** seguir o Next (loader configurado em `next.config.ts`). **Consequência:** o CSS depende do Turbopack (padrão do Next 16); `next build --webpack` não processaria o Tailwind sem trocar para o plugin PostCSS. Não afeta a exportação estática nem a portabilidade de deploy.

### D-013 · shadcn/ui, tema e `cn`
**Decisão:** `shadcn init -t next -d` gerou o estilo `base-nova` (Base UI, sem preferência do usuário). Os aliases foram movidos para `@/shared/components`, `@/shared/ui` e `@/shared/lib/utils`. O gerador usa o pacote `cn` (do mesmo mantenedor, repositório `shadcn-ui/cn`) no lugar de `clsx` + `tailwind-merge`. Tema claro/escuro com `next-themes` (`attribute="class"`), como a documentação do shadcn recomenda. **Dependências novas:** `next-themes` (a documentação do shadcn a recomenda; alternativa: script próprio, mais código a manter; impacto pequeno). Corrigido o CSS gerado: `--font-sans` apontava para si mesmo.

### D-014 · Fonte hebraica: Cardo
**Decisão:** `Cardo` via `next/font/google` (subset `hebrew`, pesos 400 e 700, licença OFL, hospedada junto do build). O objetivo é hebraico **bíblico**, então a escolha foi a fonte de aparência de edição impressa da Bíblia Hebraica. Comparada lado a lado, com o texto da spec, com **Frank Ruhl Libre** (aparência de jornal) e **Noto Serif Hebrew** (moderna e neutra, usada antes nesta fase): as três exibem todos os sinais; a Cardo é a que mais lembra o texto bíblico. O `next/font` lista o subset `hebrew` para a Cardo no próprio pacote do Next.
**Testada** com todas as palavras e versículos da spec (`/dev/hebrew`; capturas em `docs/images/`).
**David (`/Users/tony/Downloads/david.ttf`):** cobre os 37 pontos de código hebraicos da spec, mas é fonte da Microsoft/Monotype/Kivun e a licença só permite embutir "conforme as restrições de embedding"; "qualquer outro uso é proibido". Não é redistribuível em um repositório/site público, então **não foi usada nem commitada**. Se o usuário tiver licença que permita, dá para trocar por `next/font/local` mudando só `layout.tsx`.
**Outras fontes bíblicas** (SBL Hebrew, Ezra SIL, Taamey David) não estão no Google Fonts; usá-las exigiria hospedar o arquivo no projeto, após conferir a licença de cada uma.
**Pendente:** revisão humana do desenho do niqqud nas capturas (`docs/content-todo.md`).

### D-015 · Fronteiras MVVM e padrões no lint
**Decisão:** `no-restricted-imports` e `no-restricted-globals` por camada em `eslint/boundaries.mjs`, **testadas** em `eslint/boundaries.test.ts` (código proibido falha, código permitido passa). `import-x/no-cycle` com `eslint-import-resolver-typescript` (sem ele o `no-cycle` não enxerga o alias `@/`; verificado com um ciclo de teste). `max-*`/`complexity` como aviso; `no-console`, `no-explicit-any`, `consistent-type-imports`, `no-floating-promises` como erro; Prettier por último. **Dependências novas (dev):** `eslint-plugin-import-x`, `eslint-import-resolver-typescript`, `eslint-config-prettier`, `prettier`, `prettier-plugin-tailwindcss`. Sem impacto no bundle. `src/content/` fica fora do Prettier (regra do hebraico).

### D-016 · Vitest sem `vite-tsconfig-paths`
O Vite 8 resolve os `paths` do tsconfig com `resolve.tsconfigPaths: true`; o plugin (recomendado pela página do Next) foi removido por depender de um `tsconfck` marcado como não mantido. Ambiente `jsdom` 31 (funciona no Node 26). Testes só unitários, conforme decidido.

### D-017 · `ProgressRepository`
**Decisão:** interface **síncrona** (o `localStorage` é síncrono e não há backend; evita ViewModels assíncronos sem necessidade), dividida em `ProgressReader`/`ProgressWriter`. Erro esperado de gravação volta como valor (`SaveResult`). `load()` nunca falha: dado ausente ou corrompido vira snapshot vazio; cartões inválidos são descartados, os válidos ficam (`parseProgressSnapshot`, validação manual, sem Zod). `InMemoryProgressRepository` mora no Model (é o dublê dos ViewModels); `LocalStorageProgressRepository` em `shared/infra` recebe o `Storage` por construtor e usa a chave `aleflab:progress`. Contrato de testes compartilhado entre as duas. O tipo `CardProgress` segue a spec §5; o agendamento Leitner é da Fase 2. **Se a Fase 2 precisar de outro formato**, subir `PROGRESS_SNAPSHOT_VERSION`.

### D-018 · Página `/dev/hebrew` temporária
Rota `noindex` só para conferir o niqqud; **remover na Fase 7**. Observação para a Fase 7: o export estático gera `dev/hebrew.html` (sem `trailingSlash`), então o Nginx precisa de `try_files $uri $uri.html $uri/ =404`; ou ativar `trailingSlash` no `next.config.ts`.

### D-019 · Orientações do Next para agentes
O `create-next-app` gera um `AGENTS.md` com um bloco que o `next dev` recria se faltar. O bloco foi incorporado ao fim do `AGENTS.md` do projeto (com os marcadores originais) e o arquivo gerado foi descartado. O bloco manda consultar `node_modules/next/dist/docs/` antes de usar APIs do Next.

### Desvios da spec nesta fase
- pnpm → npm (D-010); TypeScript 7 → 6.0.3 (D-011); loader Tailwind (D-012); `vite-tsconfig-paths` dispensado (D-016); fonte David não usada por licença (D-014).

## Decisões da Fase 2

### D-020 · Semântica do Leitner e vencimento
**Decisão:** cartão novo parte da caixa 1. **Errei:** volta à caixa 1 (conta erro). **Difícil:** fica na caixa atual (conta acerto). **Acertei:** sobe 1. **Fácil:** sobe 2. Caixa máxima 5. Intervalos `[1, 2, 4, 8, 16]` dias (D-002). O vencimento é a **meia-noite local** do dia calculado, então estudar às 21h não adia a revisão para a noite seguinte. Um cartão está vencido quando `dueAt <= agora`. A estratégia fica atrás de `ReviewScheduler`, trocável sem tocar no ViewModel nem na View. *Fora do escopo (YAGNI):* recolocar "Errei" na fila da sessão, embaralhar, limite de novos por dia.

### D-021 · Tela cliente sem `useEffect` (substitui o efeito previsto na decisão 4 do plano)
**Contexto:** o site é estático; o servidor não tem `localStorage`. O plano previa um `useEffect` para ler o progresso após a hidratação. **Decisão:** `ClientOnly` + `useIsClient()` (`useSyncExternalStore` com `getServerSnapshot = false`). A tela só monta no navegador, então o ViewModel lê o repositório no inicializador do `useState`, sem efeito e sem estado de "carregando" dentro do ViewModel. **Consequência:** servidor e primeiro render do cliente produzem o mesmo HTML ("Carregando…"); verificado no navegador sem erros de hidratação.

### D-022 · Injeção de dependências e ponto de composição
`Clock` (`shared/lib`), `ProgressRepositoryContext` (`features/progress/viewmodel`) e `ClockContext` (`shared/hooks`) são contextos sem valor padrão (lançam erro se faltar o provider). `src/app/AppProviders.tsx` é o único lugar que escolhe `systemClock` e `LocalStorageProgressRepository`; se o navegador bloquear o `localStorage`, usa um armazenamento que falha e a tela avisa que o progresso não foi salvo. Os testes usam `InMemoryProgressRepository` e um `FakeClock`. O formato do snapshot (D-017) **não mudou**.

### D-023 · Conteúdo dos baralhos e hebraico no meio de texto
`src/content/decks/vocabularyDeck.ts` (18 palavras da seção 6.5) e `conceptsDeck.ts` (11 cartões) foram **gerados por script** a partir da spec: nenhum sinal hebraico foi redigitado, e um teste confere que cada trecho hebraico dos baralhos aparece idêntico na spec. As respostas de "Conceitos" foram **reescritas em pt-BR** a partir das seções 6.1 a 6.3, sem acrescentar fatos; todas aguardam revisão humana (`content-todo.md`). Ids dos cartões são estáveis (`vocabulary-av-pai`): como o progresso é salvo por id, **não renomeie ids já publicados**. `splitHebrewRuns` + `MixedText` isolam cada trecho hebraico com `<bdi lang="he" dir="rtl">` (regra de bidi da spec §2).

### D-024 · Rotas e acessibilidade da Fase 2
Rotas `/flashcards` e `/flashcards/[deckId]` (`generateStaticParams`, `dynamicParams = false`, export estático). O cartão é um `<button>` nativo (clique, Espaço e Enter); atalhos 1 a 4 avaliam depois de virar; o verso fica em região `aria-live="polite"`; o foco volta ao cartão a cada troca. Verificado em Chrome real (viewport 390 px): virar, avaliar com mouse e teclado, gravar em `aleflab:progress`, recarregar e manter a fila, contadores na lista de baralhos. **Pendente conhecido:** o site não tem favicon, então o navegador registra um 404 de `favicon.ico`; o wordmark é só texto (spec §0.3), então não adicionei imagem sem perguntar.

## Decisões da Fase 3

### D-025 · Feature `hebrew` (só Model) e divisão em letras
`src/features/hebrew/model/` guarda `Word`, `Syllable`, `splitLetters` e `syllableBreaks`, porque o quiz e a leitura (Fase 4) usam a mesma palavra. Desvio da spec §5: cada `Syllable` ganhou `translit`, e `text` é o pedaço **hebraico** da palavra (D-003: sílabas curadas, nunca calculadas). `splitLetters` agrupa cada letra (U+05D0 a U+05EA) com seus sinais por expressão regular, sem tocar em maqef, paseq, sof pasuk e nun hafukha. **Não** usa `Intl.Segmenter` (MDN: Baseline desde abril de 2024, mas sem tabela de versões verificada); um teste exige que o resultado seja idêntico ao do `Intl.Segmenter` para todas as palavras da spec.

### D-026 · Modelo do quiz
`Question` e `Answer` são uniões discriminadas (spec §5). O comportamento por tipo (`isCorrect`, `promptOf`, `correctAnswerOf`) fica em `questionBehavior.ts` com `switch` exaustivo: com 4 tipos, um registro de handlers exigiria `as` por causa da correlação entre pergunta e resposta, e o compilador já aponta cada `switch` a atualizar quando um tipo novo entra. Resposta de tipo errado nunca é correta. A sessão (`QuizSession`) é imutável e pura. **Escolhas:** um único "Quiz da aula" com 22 questões em ordem fixa (6 de múltipla escolha, 6 de V/F, 5 de dividir, 5 de contar vogais), sem embaralhar nem cronômetro; "contar vogais" com botões de 1 a 5; os erros viram cartões **ao final** do quiz (fechar a aba antes disso não salva nada); um erro já presente em "Meus erros" mantém o cartão e o progresso (sem duplicar nem zerar).

### D-027 · "Meus erros" e persistência
Os cartões de erro têm texto próprio, então não cabem no snapshot de progresso, que **não mudou**. `MistakesRepository` (interface no Model de flashcards), `InMemoryMistakesRepository`, `LocalStorageMistakesRepository` (`aleflab:mistakes`, formato `{ version: 1, cards }`, validação na borda, contrato de testes compartilhado). Cartão: id `mistake-<id da questão>`, `deckId` `meus-erros` (também o segmento da rota `/flashcards/meus-erros`, que tem prioridade sobre `[deckId]`). O progresso desses cartões usa o mesmo `ProgressRepository`. O baralho aparece sempre na lista, com "Nenhum cartão ainda" enquanto vazio.

### D-028 · Conteúdo do quiz
`src/content/quiz/lessonQuiz.ts` foi **gerado por script** a partir da spec: as 5 palavras de 6.6 e os trechos hebraicos citados nas perguntas. A divisão em letras segue a transliteração e os tipos da spec (`mid·bar` vira `מִדְ | בָּר`). As alternativas erradas de múltipla escolha e os enunciados de V/F foram **escritos por mim** em pt-BR a partir dos fatos de 6.1 a 6.3, sem hebraico novo. Testes: o hebraico aparece idêntico na spec, as sílabas juntas reconstroem a palavra, os cortes caem dentro da palavra, e nº de vogais = nº de sílabas.

### D-029 · Acessibilidade e verificação da Fase 3
Alvos e rótulos: o corte entre letras é um botão com `aria-pressed`, rótulo "Cortar depois da letra N" e sinal visível ("|" ou "·"); respostas marcadas com texto ("✓ Resposta certa", "✗ Sua resposta"), nunca só cor; o foco vai para a pergunta nova e, depois de responder, para o botão de avançar. Verificado em Chrome real (390 px): quiz completo de 22 questões, nota igual às respostas, 12 erros viram 12 cartões persistidos, lista de baralhos e "Meus erros" refletem, estudar um cartão de erro, refazer o quiz sem duplicar e sem perder o progresso do cartão; console sem erros (exceto o 404 conhecido de `favicon.ico`). **Defeito encontrado e corrigido na verificação:** o verso do cartão de erro saía com ponto duplo ("semivogal..").

## Mudança de escopo (2026-12-09)

### D-030 · O AlefLab passa a ser um curso em 4 níveis
**Contexto:** o escopo inicial cobria um assunto (divisão silábica e guturais). A intenção do produto é um estudo **amplo** do hebraico bíblico. **Decisão:** 4 níveis: **1. Alfabetização** (reconhecer, escrever e pronunciar), **2. Formação de palavras** (vocabulário, preposições, artigos, estrutura), **3. Gramática bíblica** (substantivos, verbos, raízes, construções sintáticas), **4. Leitura e interpretação** (ler passagens e analisar o texto original). Cada nível tem módulos com lição, baralho(s), quiz e, quando couber, fluxograma (spec 4.0). Navegação livre, com a ordem sugerida na trilha. Pronomes, números e outros assuntos ficam fora por ora. **Encaixe do que já existe:** a aula (spec 6.1 a 6.8) vira o módulo "Sílabas e guturais" do Nível 1; Gênesis 1:14-15 (6.4) é o texto do Nível 4; os 4 fluxogramas da spec 4.4 pertencem ao Nível 1. **Compatibilidade:** os ids de cartões, baralhos, perguntas e quizzes já salvos no navegador **nunca são renomeados**. **Substitui o ROADMAP antigo** a partir da Fase 4 (D-033).

### D-031 · Política de conteúdo: rascunho com fonte e revisão humana
**Contexto:** a regra anterior proibia qualquer hebraico fora da spec. O novo escopo precisa de alfabeto, vogais, partículas, vocabulário e gramática, que a spec não traz. **Decisão:** o conteúdo novo é **rascunho escrito a partir de fontes públicas sérias** listadas em `docs/sources.md` (licença lida na página da própria fonte), com a fonte citada em cada item. **Nunca de memória.** Cada item e módulo tem `status: "rascunho" | "revisado"`; só passa a revisado depois de uma pessoa conferir, e enquanto houver rascunho o site mostra um aviso. Glosas em inglês traduzidas para pt-BR são rascunho. **Cautelas:** o README do STEPBible-Data diz que alguns de seus conjuntos foram criados com IA (não usar sem conferir); o texto de Gesenius é acadêmico e serve para checar a exatidão, não para o tom. **Consequências:** `AGENTS.md` (regra 4), `.claude/rules/hebrew-content.md` e a spec (§0 item 2) foram atualizados. A regra "nunca invente nem corrija hebraico" **continua valendo**.

### D-032 · Público, contexto e convenções do conteúdo
- **Público:** qualquer criança deve entender: frases curtas, analogias, todo termo técnico explicado na primeira vez, junto do nome hebraico.
- **Contexto sempre bíblico:** exemplos e palavras da Bíblia Hebraica, com referência; nada de hebraico moderno.
- **Transliteração:** a convenção simples da spec (`ruach`, `sha'ul`) em todos os módulos.
- **Vocabulário inicial:** cerca de 100 palavras, por tema; significados em pt-BR como rascunho.
- **Pronunciar e escrever** (sem áudio, spec 4.8): pronunciar = som descrito + transliteração; escrever = reconhecer a forma da letra, diferenciar letras parecidas e, havendo fonte, a ordem dos traços. Sem tela de escrita à mão.

### D-033 · ROADMAP reorganizado
Fases 1 a 3 (Fundação, Flash cards, Quiz) continuam concluídas. Novas: **4. Currículo** (ajuste do que existe, sem hebraico novo), **5. Nível 1**, **6. Nível 2**, **7. Nível 3** (provavelmente em duas fases), **8. Nível 4**, **9. Progresso**, **10. Acabamento e portabilidade** (a antiga Fase 7). Os 4 fluxogramas foram para a Fase 5 porque tratam de sílabas e guturais. A leitura de Gênesis 1:14-15 foi para a Fase 8. Nenhuma instalação de pacote é prevista; o item de Docker/Kubernetes da Fase 10 segue pendente da sua decisão de escopo.

## Decisões da Fase 4

### D-034 · Modelo do currículo
`Level`, `Module`, `Source` e `ContentStatus` (spec §5) vivem em `src/features/curriculum/model/`; os dados em `src/content/curriculum/` (4 níveis, **18 módulos**: 5 + 6 + 4 + 3, e as fontes S-001 a S-004 espelhando `docs/sources.md`). **Desvio da spec §5:** `Level` não tem `moduleIds`; os módulos de um nível são derivados de `Module.levelId`, para não haver duas fontes da verdade (e a spec foi ajustada). Um módulo sem baralhos e sem quizzes é só anunciado ("em breve"); `isModuleAvailable` é derivado, não guardado. A trilha é **conteúdo estático**: telas em Server Components, sem ViewModel (padrões, seção 6). Testes de consistência: ids únicos, todo id citado existe, todo baralho e quiz pertence a **exatamente um** módulo, ids de perguntas únicos entre quizzes (os cartões de erro dependem deles), nenhum hebraico nos textos da trilha.

### D-035 · Rotas e agrupamento
`/` é a trilha (a home); `/modulos/[moduleId]` (todos os módulos, estático); `/flashcards` agrupado por módulo, com "Meus erros" numa seção "Seus cartões"; `/quiz` virou **lista** e `/quiz/[quizId]` abre o quiz (o antigo `/quiz` não abre mais o quiz direto). Não há página de nível: a home já agrupa por nível. Nas páginas de baralho e de quiz, o aviso de rascunho vem do módulo dono (`findModuleOfDeck/Quiz`). Variáveis locais não podem se chamar `module` (regra do ESLint do Next); usei `courseModule`.

### D-036 · "Sílabas e guturais" continua rascunho
O conteúdo da aula ainda aguarda revisão humana (`content-todo.md`), então o módulo está `status: "rascunho"` e o aviso aparece na trilha, na página do módulo, na lista de baralhos, na lista de quizzes e nas telas de estudo. Quando você revisar, basta mudar o `status` do módulo para `"revisado"`.

### D-037 · Compatibilidade com dados salvos e `Card.kind`
Os ids de baralhos, cartões e perguntas são travados por um teste (`src/content/persistedIds.test.ts`, 2 baralhos, 29 cartões, 22 perguntas). `CardKind` mantém os valores `vocab` e `concept`, que ficam salvos no navegador nos cartões de "Meus erros"; só se **acrescentam** valores. A decisão de mostrar o hebraico na frente do cartão ficou em um único lugar, `hasHebrewFront(card)`, e a lista de tipos válidos deixou de estar duplicada no validador. **Verificado em Chrome real** semeando o `localStorage` no formato exato da Fase 3: o progresso e o cartão de "Meus erros" antigos foram lidos e estudados, e navegar não alterou os dados salvos.

### D-038 · Fonte com o alfabeto completo
A página temporária `/dev/hebrew` ganhou o alfabeto (27 letras: as 22 e as 5 finais), **gerado da faixa Unicode U+05D0 a U+05EA**, sem digitar hebraico (só exercita a fonte; não é conteúdo). A Cardo renderiza todas, inclusive as formas finais (captura conferida em 390 px).

## Ajuste de conteúdo (2026-12-09)

### D-039 · O site se explica sozinho
Textos como "Vocabulário da aula" e "Quiz da aula" supunham uma aula que a pessoa que usa o site nunca assistiu. **Decisão:** nenhum texto do site pode supor conhecimento prévio nem citar aula, vídeo, curso ou material externo. Renomeados: "Primeiras palavras" (antes "Vocabulário da aula") e "Quiz de sílabas e guturais" (antes "Quiz da aula"). **Os ids não mudaram**, então o progresso salvo continua valendo. A regra entrou na spec (§0, item 6), no `AGENTS.md` e em `.claude/rules/hebrew-content.md`.

## Decisões da Fase 5

### D-040 · Como o conteúdo do Nível 1 é produzido
Os dados (`src/content/level1/`) são **módulos TypeScript** em que o hebraico sai de **pontos de código Unicode** (`String.fromCodePoint`), nunca digitado; os nomes seguem os nomes oficiais do Unicode (S-005) na grafia simples do projeto; os sons e as explicações são descrições em linguagem simples das seções citadas do Gesenius (S-004). Baralhos (`level1Decks.ts`) e quizzes (`level1Quizzes.ts`) são **calculados desses dados**, então não podem divergir deles. Os quizzes usam `buildChoiceQuiz`: as alternativas erradas são respostas reais do mesmo conjunto (nada inventado), a posição da certa gira de pergunta em pergunta e o quiz é sempre o mesmo. Todo item é rascunho (D-031) e está em `content-todo.md`.

### D-041 · Fontes: o que entrou e o que ficou de fora
Entrou **S-005 (Unicode, licença V3)**. **Não usamos o léxico breve do STEPBible (TBESH):** o cabeçalho diz que as definições vêm do "Abridged BDB" da Online Bible e que é preciso pedir permissão a ela, apesar da etiqueta CC BY; os significados virão do léxico do Open Scriptures (S-003, Strong e BDB em domínio público). O **rafe** ficou de fora (não achei uma definição citável nas seções lidas) e o **sof pasuk** é descrito só pelo que se observa nos dados (aparece no fim de cada versículo). Não incluí "diferenciar letras parecidas": nenhuma fonte tratou disso.

### D-042 · Lições e fluxogramas sem dependências novas
Lição = lista de blocos tipados (parágrafo, subtítulo, lista, destaque "dica/atenção/exceção", exemplo, tabela) renderizada em Server Components; `references` diz de onde vêm os fatos. **Fluxograma = passos numerados com links** ("Sim: vá para o passo 4"), em vez de React Flow: não exige instalar pacote, funciona com teclado e leitor de tela em qualquer tela, e dá para verificar por teste (`findFlowchartProblems`: setas quebradas, becos sem saída, passos inalcançáveis, pergunta sem as duas respostas). Os 4 fluxogramas da spec 4.4 estão no módulo "Sílabas e guturais".

### D-043 · Hebraico legível para crianças nas tabelas
Na primeira versão, os sinais de vogal ficaram minúsculos nas tabelas (o `MixedText` reduz o hebraico dentro de texto). Correção: o círculo pontilhado (U+25CC) passou a fazer parte do trecho hebraico, para o sinal ficar junto dele, e **célula de tabela que é só hebraico é exibida grande** (`isHebrewOnly`). Verificado em Chrome real (390 px).

### D-044 · Exatidão revisada contra as fontes
Antes de fechar a fase, cada afirmação das lições foi conferida contra o trecho do Gesenius lido. Duas correções: dizer que "todas as letras são consoantes" ganhou o complemento do Gesenius ("algumas, como vav e yod, às vezes ajudam a mostrar uma vogal"); o fluxograma do shevá declara que é uma regra simplificada, que não cobre todos os casos. A família "E e I" do segol simplifica o Gesenius, que o lista nas duas famílias (§8); isso fica registrado em `content-todo.md`.

## Decisões da Fase 6

### D-045 · Vocabulário: como as 100 palavras foram escolhidas
A frequência de cada palavra foi **contada em toda a Bíblia Hebraica** (OSHB, 39 livros, 306.785 palavras). Entre as mais frequentes (só substantivos, verbos e adjetivos) escolhi 100, agrupadas em 6 temas (Deus e pessoas, Criação e natureza, O corpo, Casa e lugares, Palavras e ideias, Ações). O hebraico (a forma do dicionário), a frequência e a glosa em inglês vêm dos dados (S-001, S-003); a **escolha dos temas e os significados em português são rascunhos meus**, escritos a partir do texto completo de significado e uso de cada entrada do léxico (a glosa curta do Strong engana: *davar* aparece como "arrange", que é a raiz, e não o uso). Os verbos estão na forma do dicionário (a de "ele fez", Gesenius §30 e §39) e a lição avisa isso; os cartões usam o infinitivo.

### D-046 · Transliterador próprio, validado contra a spec
A transliteração acadêmica do Strong diverge da convenção do projeto (escreve *ab* onde a spec escreve *av*). Escrevi `scripts/content/translit.py` e o validei com `translit_selftest.py` contra **42 palavras da spec** (tabela 6.1, vocabulário 6.5 e palavras do versículo da tabela 6.4): 42 de 42. Regras: bet sem dagesh é v; chet é ch; he e alef finais mudos não se escrevem; patach furtivo é lido antes da letra (*ruach*); o vav inicial com ponto é *u*; kamatz ou patach + yod com shevá formam *ai* (*laila*); o shevá é vocal no começo da palavra, depois de vogal longa, sob letra dobrada e como o segundo de dois. **Não** escreve a dobra do dagesh forte (como na spec: *hashamayim*) e ignora a inconsistência da spec com apóstrofo e ts/tz (o teste compara sem apóstrofo e com tz). Os testes revelaram regras que faltavam (vav inicial, ai com kamatz, shevá depois do "e"), todas corrigidas. Toda leitura gerada é rascunho.

### D-047 · Passagens de Gênesis vêm do OSHB
`scripts/content/build_passages.py` extrai Gênesis 1:1-5, 1:14-15 e 1:26-27 (109 palavras) com as **partes de cada palavra** (prefixo, base, sufixo), lema e código de morfologia como o OSHB marca. O texto de 1:14-15 foi **conferido com o da spec: é o mesmo**, mas as fontes guardam os sinais combinantes em ordens diferentes (dagesh, vogal, ponto do shin), que o Unicode trata como equivalentes e aparecem iguais na tela. A conferência usa a equivalência canônica só para **comparar**; o texto guardado **nunca é normalizado nem reordenado** (regra do hebraico). Foram removidos a cantilação e o meteg (o projeto mostra só o niqqud). Isso fecha a pendência "conferir o texto de Gênesis 1:14-15 com uma edição confiável".

### D-048 · Partículas e prefixos
Preposições, conjunções e o marcador אֵת vêm do léxico (S-003). Os **prefixos** (artigo, vav, בְּ, לְ, כְּ, מִ) têm hebraico gerado de pontos de código e significado do Gesenius: §35 (artigo), §102 ("בְּ in, at, with. לְ towards, to, for. כְּ like, as, according to"), §101 e §102 (מִן "from, out of"), §104 (וְ "and"). **O léxico breve do STEPBible não foi usado** (D-041). A palavra אֱלֹהִים ficou de fora do exercício de gênero e número: a forma é plural, e um exercício de iniciantes sobre número precisaria de uma explicação própria. O baralho do marcador de objeto direto tem poucos cartões porque os versículos têm poucas ocorrências; ele **cresce sozinho** quando houver mais passagens (Fase 8).

### D-049 · Glossário
`/glossario`: Model puro (`searchGlossary` ignora maiúsculas e acentos latinos, mas **mantém os sinais hebraicos**, que também são combinantes), ViewModel com a busca e tela com `<dl>`, contador em região de status e link para o módulo de cada termo. 29 termos em linguagem simples (incluem os 13 da spec 6.8), todos rascunho.

### D-050 · Exercícios gerados dos dados
`buildChoiceQuiz` ganhou `candidates` por pergunta (para uma pergunta ter alternativas em hebraico e outra em português) e `extraWrongOptions` (respostas reais de conjuntos relacionados). Um defeito apareceu e foi corrigido: com conjuntos pequenos o sorteio das alternativas repetia opções; agora é determinístico e sem laço.

## Decisões da Fase 7

### D-051 · O Nível 3 é calculado da análise do texto
Os quatro módulos (Substantivos, Verbos, Raízes, Construções sintáticas) usam a **análise morfológica do OSHB** das passagens de Gênesis: o estado de cada substantivo, a família (stem) e a forma de cada verbo, as raízes (as consoantes da forma do dicionário do léxico) e as frases. Os nomes das famílias e das formas seguem as tabelas do OSHB. Cada afirmação gramatical das lições repete uma frase do Gesenius citado (§30, §39, §40, §89, §111, §128, §140 a §142). Baralhos e quizzes são calculados da mesma análise, então não divergem dela.

### D-052 · Regras estritas para frases e cadeias (erro encontrado e corrigido)
A primeira versão do código tratava **qualquer substantivo depois de um verbo como "sujeito"** e **qualquer construto seguido de substantivo como "cadeia"**. Ao revisar a saída, achei erros: *קָרָא לָיְלָה* ("chamou noite", objeto), *נַעֲשֶׂה אָדָם* ("façamos o homem", objeto), *הָיְתָה תֹהוּ* (predicado) e *בְּצַלְמֵנוּ כִּדְמוּתֵנוּ* (duas expressões paralelas com sufixo). Agora: **a frase verbal** só aceita o substantivo seguinte quando ele é "Deus" sem prefixo (o exemplo do próprio Gesenius §140, "e Deus disse") ou quando o verbo é "ser" no imperfeito sequencial ou no jussivo ("e houve tarde", "haja luz"); **a cadeia de construto** exige que o primeiro substantivo não tenha sufixo pronominal e que o segundo tenha no máximo o artigo, sem repetir pares. Resultado: 13 frases e 9 cadeias, todas corretas, em vez de mais exemplos duvidosos. Testes travam os casos errados.

### D-053 · Limites do Nível 3
Há só 4 famílias de raiz e 17 verbos porque os dados se limitam às passagens de Gênesis (D-047); eles crescem sozinhos quando houver mais passagens. As raízes só se calculam para verbos (a raiz de um substantivo exigiria uma fonte que as ligasse). A frase nominal é explicada só em texto (o exemplo do Gesenius não foi copiado para não digitar hebraico). Os nomes das famílias do verbo ficam como o OSHB os escreve (Qal, Niphal, Piel, Hiphil...).

## Decisões da Fase 8

### D-054 · Leitura com camadas
`/leitura/[passageId]` para as três passagens (Gênesis 1:14-15 da spec, 1:1-5 e 1:26-27). **Dois modos:** "Ler sem ajuda" mostra só o hebraico com vogais (as palavras nem são botões); "Conferir com ajuda" liga as camadas **transliteração, significado de cada palavra, destaques e tradução** (cada uma pode ser desligada) e transforma as palavras em botões que abrem o painel. A camada **vogais** funciona nos dois modos e esconde o niqqud (`stripPoints` mantém o maqef e o sof pasuk). O maqef e o sof pasuk são lidos do texto do verso (`readingWords`), porque as fontes guardam as palavras sem eles.

### D-055 · Destaques calculados, nunca só cor
Os destaques são calculados dos códigos do OSHB (artigo, objeto direto, preposição, conjunção) e das letras (gutural com hatef ou artigo alongado, patach furtivo, bet com e sem dagesh, maqef), com as categorias da spec 4.3 mais as partículas. Testados nas palavras da tabela 6.4 da spec. **Cada destaque tem estilo de linha próprio** (sólida, dupla, pontilhada, tracejada, ondulada, linha em cima, fundo, contorno e borda dupla), **um nome em texto embaixo da palavra e uma legenda**, então não depende de cor (spec §2).

### D-056 · Painel por palavra
Mostra as partes da palavra (prefixo, base, sufixo) com a classe e o detalhe de cada uma (`describePart`), a forma do dicionário, a raiz (só para verbos), a glosa original em inglês como fonte e "o que observar": a anotação da spec para as palavras da tabela 6.4 (`src/content/reading/notes.ts`, reescrita para crianças) mais a dica de cada destaque. **Fica de fora a divisão silábica por palavra:** a spec só tem divisões curadas à mão (D-003) para 5+15 palavras, e o divisor automático é opcional (Fase 9).

### D-057 · Traduções e passagens
A tradução livre do versículo existe só para Gênesis 1:14-15 e vem da spec (um teste exige que seja idêntica); nas outras passagens, a camada de tradução não aparece e o aluno vê o significado de cada palavra. **Não escrevi traduções de versículo** (seriam conteúdo meu sem fonte). O módulo "Análise palavra por palavra" tem lição, baralho de 40 palavras e um quiz de classes gramaticais (40 perguntas); "Mais passagens" lista 1:1-5 e 1:26-27. Com isso os **18 módulos têm conteúdo** e nenhum diz "em breve".

### D-058 · Defeitos achados na verificação
O lint pegou uma mutação de variável durante a renderização no ViewModel (corrigido com funções puras); a legenda dos destaques tinha o sublinhado cruzando o texto da linha seguinte (corrigido com uma grade de duas colunas).

## Decisões da Fase 9

### D-059 · Painel de progresso e registro de atividade
`/progresso` mostra, por nível e módulo, cartões estudados e bem aprendidos (caixa 4 ou mais), acertos nos cartões, quizzes feitos e a melhor nota de cada quiz, a sequência de dias e os "pontos fracos" (menos de 70% de acertos, com ao menos 5 respostas, ou quiz abaixo de 70%). Os dias de estudo e os resultados dos quizzes ficam em `aleflab:activity` (`ActivityLog`, repositório injetado, mesmo contrato de teste dos outros). Estudar um cartão ou terminar um quiz conta o dia. Sem o provedor de atividade, as telas funcionam sem registrar (`useActivityRecorder`).

### D-060 · Fora da Fase 9
A linha do tempo não foi feita: só confirmei uma fato com fonte (Gesenius §7: os sinais de vogal foram desenvolvidos entre os séculos VI e VII d.C.), pouco para uma linha do tempo. O divisor automático de sílabas (opcional) também ficou de fora.

## Decisões da Fase 10 (parcial)

### D-061 · Rotas `.html` e arquivos de implantação
Mantido `trailingSlash: false`; o Nginx usa `try_files $uri $uri.html $uri/ =404` (receita oficial do Next, `docs/app/guides/static-exports`). `/dev/hebrew` removida (D-018) e favicon `src/app/icon.svg` (a letra alef, escrita como entidade `&#x5D0;`). `Dockerfile` (Node 26 + `nginx-unprivileged`, porta 8080), `docker-compose.yml` e `deploy/k8s/` foram escritos **sem ser executados**. Falta: Lighthouse, README final, teste das receitas.

## Correção do módulo Marcadores

### D-062 · Dagesh forte ou leve: o contexto decide
O módulo mostrava os dois dageshes como o mesmo ponto e não dava como distingui-los. Agora a regra (Gesenius §12, §13, §20, §21) está em código (`dagesh.ts`, testado): fora das seis letras bet, gimel, dalet, kaf, pe e tav o ponto é forte; nas seis, é forte se há **vogal na letra de antes**, leve se há só **shevá parado**, e, na primeira letra da palavra, leve se a **palavra de antes** termina em consoante sem vogal (ou se abre o texto). Quando a palavra de antes termina em vogal, o ponto depende do acento (que o curso não mostra), então esses casos **não entram** nos exemplos nem nas respostas; o mesmo vale para o bet com shevá depois de vogal (§21 d). O vav com ponto sem vogal é shureq e o ponto no he final é mapik, não dagesh. Os 17 exemplos são classificados pelo código e mostram a palavra de antes quando ela decide. Novos: lição reescrita com passos e tabelas, baralho `dagesh-context`, quiz `dagesh` e fluxograma `dagesh-kind`. Os dois cartões de dagesh do baralho Marcadores deixaram de mostrar o mesmo ponto (mesmos ids, agora perguntam como distinguir).

### D-063 · Cartões que viram
O cartão agora gira (CSS 3D, 500 ms) para mostrar o verso, sobe um pouco ao passar o mouse e entra com uma animação curta a cada cartão novo. Com `prefers-reduced-motion`, a troca é imediata. As duas faces ficam na página; a face virada para trás fica com `aria-hidden` e uma região `role="status"` (só para leitores de tela) diz "Verso: …". Sem dependência nova.

### D-064 · Visual dos cartões (paleta Tranquilidade)
Cartões em formato de carta (retrato, cantos bem arredondados, borda fina e sombra suave em camadas, com etiqueta "Palavra" ou "Pergunta"; sem borda grossa) com **tons suaves** da paleta "Tranquilidade" sugerida pelo usuário (algodão, pêssego, palha e o verde-sálvia): variáveis `--tone-*` em `globals.css`, com texto marrom escuro (`--tone-ink`) no tema claro e tons profundos e foscos com texto claro no escuro; o fundo do tema claro ficou um branco quente. Cartão de palavra é verde-sálvia e cartão de pergunta é pêssego; os botões de avaliação usam argila, pêssego, sálvia e palha; os baralhos viram cartões limpos, com um selo colorido com o número de cartões e o texto "para revisar", "novos" e "cartões" em tom discreto; a sessão tem barra de progresso. A altura do cartão é limitada (42% da altura da tela) para os botões caberem num celular.

### D-065 · O giro do cartão e o verso
O verso segue a frente (borda fina, etiqueta "Resposta", dica "Toque para voltar") com um degradê suave do tom do cartão para a cor da superfície, em vez de um bloco chapado. O giro é uma transição CSS contínua de 650 ms no eixo vertical, em perspectiva (1400 px), sem "salto" para a frente (a versão com keyframes de 800 ms, `translateZ` e brilho foi descartada por parecer brusca). Para dar realismo, a face escurece um pouco ao passar de lado e uma sombra "na mesa" encolhe e suaviza. Nada se mexe antes do primeiro giro, e com movimento reduzido a troca é imediata. Os botões de avaliação voltaram ao estilo dos outros botões do site (contorno neutro), com só uma bolinha da paleta para distinguir cada resposta.

### D-066 · O mesmo visual no quiz e na trilha
Os tons ficaram em `src/shared/ui/tones.ts` (`toneAt`) e o visual limpo dos baralhos foi levado à trilha (cartões de módulo com a etiqueta "Disponível" no tom do nível e uma bolinha no título do nível), à lista de quizzes (selo com o número de perguntas), às opções de múltipla escolha (cartões; depois de responder, a certa fica em sálvia e a errada em argila, sempre com o texto "Resposta certa" ou "Sua resposta") e ao painel de feedback (sálvia se acertou, argila se errou).

### D-067 · Começar do zero
No fim de `/progresso` há a seção "Começar do zero": o botão "Zerar meu progresso" abre uma confirmação (`role="alertdialog"`, foco em "Cancelar") antes de apagar. Ao confirmar, os três repositórios (`aleflab:progress`, `aleflab:mistakes` e `aleflab:activity`) são salvos vazios, sem mudar as interfaces, e o painel recarrega do armazenamento. Se o navegador não deixar gravar, a tela avisa. A preferência de tema não é apagada.

### D-068 · Fonte manuscrita (Kalam) nos cartões e nos quizzes
A **Kalam** (Indian Type Foundry, licença SIL OFL 1.1, conferida no repositório `google/fonts`, `ofl/kalam`) é usada só no texto curto em português: frente e verso dos cartões, e a pergunta e as opções de cada questão do quiz. Fica de fora: o hebraico (continua em Cardo; o componente `<Hebrew>` define a própria fonte, então um trecho hebraico dentro de uma frase em Kalam não muda), as explicações e o feedback, as lições, os botões e os rótulos. Carregada por `next/font/google` (peso 400, subconjunto `latin`, `display: swap`): o arquivo é baixado no build e servido junto com o site, sem chamada ao Google em produção; se falhar, cai para a fonte atual. Escolhida entre Patrick Hand, Kalam, Schoolbell e Caveat numa página de comparação. Classe `font-hand`.

### D-069 · Imagens nas palavras do vocabulário
As palavras do vocabulário ganham um desenho quando ele ilustra o significado sem ensinar nada errado (`src/content/level2/visuals.ts`, 66 das 100 palavras, em rascunho). Os desenhos são **Twemoji em SVG** (fork `jdecked/twemoji`, licença **CC BY 4.0**, que exige crédito: texto no rodapé do site e `public/emoji/LICENSE-GRAPHICS.txt`); o Noto Emoji foi descartado porque o repositório deixou de trazer os SVG coloridos. Ficam de fora, de propósito: Deus e os títulos de Deus (não se representa), ideias abstratas (bondade, santidade), "pai" e "irmão" (o Twemoji não tem desenho que mostre parentesco) e palavras cujo desenho ensinaria uma ideia errada. **Onde aparecem:** na tabela das lições de vocabulário (`/modulos/vocabulario`); no **verso** dos cartões (a frente fica só com o hebraico, para não dar a pista); no quiz de vocabulário, só **depois** de responder (antes daria a resposta); e num **quiz novo de imagens** (15 perguntas: vê a imagem, escolhe a palavra em hebraico; "adam" fica de fora porque o desenho serviria também para "ish"). Nos erros do quiz de imagens, o cartão de "Meus erros" pergunta pelo significado por escrito e traz o desenho no verso. O desenho é decorativo (`aria-hidden`): o significado está sempre escrito.

### D-070 · Rotas em pastas (`trailingSlash`) e subcaminho
A conferência da documentação oficial (10/12/2026) mostrou que S3, CloudFront e Cloud Storage **não** mapeiam `/quiz/foo` para `quiz/foo.html` e que o Netlify só documenta a forma de pasta. Por isso `next.config.ts` passou a usar `trailingSlash: true` (cada rota vira `pasta/index.html`; o Nginx continua com a receita oficial do Next.js e serve as duas formas). Também ganhou `basePath` pela variável `NEXT_PUBLIC_BASE_PATH` (vazia por padrão), para o GitHub Pages em subcaminho; conferido que o build com `/aleflab` prefixa os recursos, os links e as imagens das palavras. `docs/deploy.md` foi reescrito com as fontes. Não foi possível editar o `.env.example` (as permissões do projeto bloqueiam), então a variável está documentada só em `docs/deploy.md` e no README.

### D-071 · Conteúdo marcado como revisado
O responsável informou em 10/12/2026 que o conteúdo foi revisado por um professor de idiomas. Os 18 módulos passaram de `"rascunho"` para `"revisado"`, os avisos de rascunho deixaram de aparecer (o mecanismo continua para conteúdo novo), "Tradução livre (rascunho)" virou "Tradução livre", os comentários `TODO(conteúdo)` do código e dos scripts viraram "Revisado por uma pessoa (D-071)" e os itens de `docs/content-todo.md` foram marcados. **Limite registrado:** a revisão foi informada, não verificada aqui, e não está dito quais telas ela cobriu; o conteúdo acrescentado nos últimos dias (contexto do dagesh, D-062, e as imagens do vocabulário, D-069) pode não ter sido visto. Conteúdo novo continua nascendo como `"rascunho"` até uma nova revisão.

### D-072 · Linha do tempo
Lição "Um pouco de história do hebraico escrito" no módulo Alfabeto, com **cinco marcos** que a gramática de Gesenius registra, cada um com a seção (§2: inscrição de Mesa, por volta de 850 a.C.; inscrição do túnel de Siloé, século VIII a.C.; moedas de Simão, 140 e 139 a.C.; §7: os sinais das vogais, séculos VI e VII d.C.; Ben-Asher e Ben-Naftali, século X d.C.). Há um aviso de que as datas são as de um livro de 1910. Ficou de fora o que não tem data ou fonte explícita (por exemplo, a origem do alfabeto).

### D-073 · Divisor automático de sílabas: não feito
O item era opcional ("dados curados vencem"). Nenhuma tela o usaria: as lições, os quizzes e os fluxogramas usam as divisões curadas (D-003), e o padrão de engenharia proíbe abstração sem uso concreto (YAGNI). Se um dia houver uma tela em que a pessoa digita ou escolhe uma palavra qualquer para dividir, vale reabrir, validando contra as palavras curadas.

### D-074 · Dois defeitos achados no site publicado
(1) **Quebra de linha no verso do cartão:** ao pôr a imagem acima do texto (D-069), o verso virou uma coluna flexível, e o `MixedText` devolve pedaços soltos (texto e hebraico), então cada pedaço ganhou a sua linha e os parênteses se separaram do hebraico. O texto agora fica num único envoltório; um teste garante que o envoltório não é flexível. (2) **"Meus erros" só recebia os erros ao terminar o quiz:** quem errava e saía antes da última pergunta não ganhava cartão, ao contrário do que o texto da tela promete. Agora cada resposta errada vira cartão **na hora** (sem duplicar), e o aviso do resultado continua contando as perguntas adicionadas.

### D-075 · Áudio da pronúncia
Gravações fornecidas pelo responsável (22 consoantes, as 6 letras begadkefat com e sem dagesh e a leitura lenta das 3 passagens de Gênesis). Tratadas por `scripts/audio/process_audio.py` (os originais ficam fora do repositório): MP3 mono, 24 kHz, 48 kbps, sem metadados, silêncio inicial aparado (15 ms), volume levado a −20 LUFS com limitador (diferença entre os clipes de 7 dB para 2,7 dB) e fade nas pontas. **2.332 KB viraram 612 KB (654 KB com as vogais e 750 KB com os verbos regravados e 826 KB com os substantivos (cerca de 1 MB no total, 996 KB, com as vogais regravadas)).** A taxa de 48 kbps foi escolhida por medida: guarda a energia dos sons agudos (ש צ ח) a 0,1 dB dos originais, e 32 kbps perdia cerca de 7 dB ali. Os arquivos ficam em `public/audio/{letters,begadkefat,passages}`; nada é baixado antes de a pessoa tocar. **Onde há áudio:** verso dos cartões do alfabeto, das famílias de consoantes e do novo baralho "Letras duras e suaves" (botão fora do cartão, que é um botão, e só depois de virar, para o nome não entregar a resposta), tabelas do alfabeto e dos dois sons das begadkefat, e a leitura de cada passagem. **Vogais:** os 12 sinais que o site ensina têm áudio (cartões do baralho de vogais e tabela da lição), em `public/audio/vowels/`. Vieram de um arquivo único (`lista-vogais.mp3`, 12 sons com pausa de 1 s, que mede cerca de 2,5 s com o fôlego), cortado nas pausas e tratado como os demais; um teste garante que nada sobra em `public/audio/`. **O shevá (posição 9) foi descartado a pedido do autor: no site ele toca a gravação do hatef segol** (`VOWEL_AUDIO_ALIASES`), então são 11 arquivos. A primeira versão das vogais (16 arquivos, com 4 variantes que o site não ensina) foi substituída por esta. O volume é medido com silêncio acrescentado ao final, porque o medidor de loudness precisa de 0,4 s e vários clipes têm menos; sem isso, cinco clipes receberam +50 dB. **Verbos:** as 17 formas verbais de Gênesis 1 que o módulo Verbos já analisa (bara, haita... vayivra) têm áudio em `public/audio/verbs/`, guardado pelo nome da transliteração sem o apóstrofo (`leha'ir` é `lehair.mp3`, via `audioSlug`). Tocam no verso do baralho "Formas do verbo", na tabela da lição e no painel de cada palavra da leitura (o botão aparece só nas palavras que têm gravação, por exemplo vayomer, e não em elohim). A página passa o mapa de gravações como objeto simples, porque um componente de servidor não pode passar função ao componente do navegador. **Verbos regravados:** os verbos passaram a vir de um único arquivo (`lista-verbos.mp3`, 17 palavras com pausa de 2 s entre elas), cortado automaticamente nas pausas (17 trechos de voz detectados com limiares de −35 a −50 dB, cada um com 0,12 s de folga antes e 0,25 s depois, sem passar do meio da pausa) e tratado como os outros. A ordem foi **confirmada comparando o hebraico da lista de gravação com o das 17 formas do site: idênticas, letra por letra**. **Substantivos:** os 14 substantivos de Gênesis 1:1-2 e 1:4-5 (bereshit, hashamayim, haaretz, vehaaretz, tohu, vavohu, vechoshech, pene, tehom, veruach, hamayim, or, haor, hachoshech) vieram de um arquivo único (`lista-substantivos.mp3`, 14 palavras com pausa de 1 s entre elas, que na prática mede de 2,1 a 2,4 s com o fôlego), cortados e tratados como os verbos, em `public/audio/nouns/`. A lista de gravação foi conferida contra os textos de Gênesis do site: as 14 palavras existem lá, com transliterações únicas. O áudio de uma palavra de Gênesis (verbo ou substantivo) é achado pela transliteração (`passageWordAudio`) e toca nos baralhos de artigo, gênero e número, estados do substantivo e palavras para analisar, nas tabelas das lições de gênero e número e de substantivos, e no painel da leitura. **Vocabulário:** as 100 palavras do vocabulário vieram de um arquivo único (`vocabulario.mp3`, 100 palavras com pausas de cerca de 1 s), cortadas nas pausas (100 sons em todas as 20 combinações de sensibilidade testadas) e tratadas como as demais, em `public/audio/vocabulary/`, guardadas pelo **número de Strong** da palavra (`H430.mp3`), que é único (a transliteração não é: há duas "kol" e duas "davar"). A lista de gravação foi conferida contra o vocabulário do site: **100 de 100 idênticas, letra e vogal, na mesma ordem**. Tocam no verso dos 6 baralhos de vocabulário e na tabela de cada tema da lição (`/modulos/vocabulario`); nas tabelas, o botão de ouvir e a imagem da palavra dividem uma coluna só, para caber no celular. O orçamento de tamanho do teste passou de 1 MB para 2 MB (o total é de cerca de 1,4 MB, baixados só ao tocar). Os quizzes não têm áudio de propósito. `PlayButton` toca um áudio por vez, repete do início e avisa se não puder tocar. **Correção:** o áudio da letra tav no arquivo de consoantes estava errado; a letra usa a gravação `11-tav-com-daguesh-he` (a mesma do tav com dagesh), definida em `LETTER_SOURCES` no script.

### D-076 · Cabeçalho fixo e tema Stone/Graphite/Cobalt (experimentado, não adotado)
O cabeçalho passou a ficar **fixo no topo** (`sticky`, fundo sólido, `z-40`) e, no celular, ocupa 2 linhas (o botão de tema sobe para a linha do logo): 71 px em vez de 105 px. O item do menu da página aberta ganhou uma linha e `aria-current="page"` (`NavLink` e `isActiveRoute`; a trilha vale também para as páginas de módulo e de leitura), e `scroll-padding-top: 6rem` impede que um foco ou uma âncora fique escondido sob o cabeçalho. **O tema Stone `#E6E6E3`, Graphite `#23262B` e Cobalt `#2F5BFF` (regra 60-30-10), com cabeçalho e rodapé em faixas grafite, foi implementado e comparado, e o responsável preferiu a paleta Tranquilidade (D-064).** As cores voltaram ao que eram; os valores do tema experimentado não ficam no código.

### D-077 · Rodapé com estrutura
O rodapé deixou de ser uma linha de texto e virou uma faixa própria (fundo de cartão e borda no topo, sem ser fixo), com três blocos: **o que é o site** (nome e uma frase, incluindo que o progresso fica só no navegador), **Navegue** (os mesmos links do cabeçalho, de `siteMenu.ts`) e **Fontes e créditos**, mais uma linha final com o "Desenvolvido com ♥ por Tony Silva" e o link para o código no GitHub. Os créditos agora incluem as fontes do conteúdo que pedem atribuição (Open Scriptures Hebrew Bible Project, CC BY 4.0, que antes não aparecia no site; a gramática de Gesenius, domínio público) além do Twemoji. No celular os links de navegação ficam numa linha corrida, para o rodapé não ocupar a tela toda. As cores seguem a paleta Tranquilidade.

### D-078 · Fluxogramas como assistente, com exemplo vivo do dagesh
Os fluxogramas deixaram de ser só uma lista de cartões com links de âncora. Cada um agora é um **assistente**: mostra uma pergunta por vez, com os botões Sim/Não (ou Continuar), o **caminho percorrido** (cada passo volta ao ser tocado), "Voltar um passo", "Recomeçar" e um resultado em destaque. Chegar a um resultado conta como dia de estudo. A lista numerada antiga continua, dentro de "Ver todos os passos de uma vez" (um `<details>` nativo), para quem prefere ler tudo e para teclado e leitores de tela. O fluxograma do dagesh tem ainda **"Veja com palavras de verdade"**: a pessoa escolhe uma palavra e vê o fluxograma decidir passo a passo, com o motivo de cada resposta. Nenhum hebraico foi digitado: as palavras vêm de `DAGESH_EXAMPLES` (Gênesis, OSHB, e Gesenius §13) e o caminho de cada uma é calculado por `dageshVerdicts`; um teste confere que cada exemplo segue as setas do fluxograma e termina na resposta que as regras dão. Os textos dos fluxogramas não mudaram. Lógica pura em `model/walkthrough.ts`, estado nos dois ViewModels, sem dependência nova. Fora de escopo por ora: um mapa de caixas e setas (ruim de ler no celular).

**Atualização (D-079):** o cartão grande com os botões Sim/Não e a lista "O caminho até aqui" foram **removidos** por redundância com o mapa mental. O mapa é a única forma de percorrer o fluxograma; embaixo dele ficam o texto completo do passo atual (anunciado a leitores de tela), "Voltar um passo" e "Recomeçar". O resto desta decisão (lista "Ver todos os passos de uma vez", exemplo vivo do dagesh, contar como dia de estudo ao chegar a um resultado) continua valendo.

### D-079 · Mapa mental que nasce fechado e se abre para baixo (em todos os fluxogramas)
Todo fluxograma ganhou um **mapa mental** abaixo do assistente (D-078): caixas para os passos, linhas e curvas entre elas, desenhado em SVG com as caixas em HTML. Ele **nasce fechado**: só o primeiro passo e a saída dele, numa pílula tracejada. A cada decisão, **só o ramo escolhido se abre** (a pílula fica cheia, sobre uma linha grossa, e o passo seguinte aparece embaixo) e o ramo não escolhido fica ao lado, fechado, ligado por uma curva fina tracejada. O mapa cresce **para baixo**: os passos já percorridos formam uma coluna, e só o que foi aberto ocupa espaço, então a largura é fixa (uma coluna de passos e uma de ramos fechados) e cabe no celular sem rolar para o lado. Tocar num ramo aberto o fecha (volta àquele passo); tocar num fechado segue por ele, trocando de caminho. O mapa e o assistente andam juntos. Depois de o leitor mexer no mapa, o passo novo é trazido para a tela (nunca ao abrir a página). O estado também está escrito (texto só para leitores de tela: "você está aqui", "já passou"), cada ramo é um botão com `aria-expanded`, e o passo atual tem `aria-current="step"` e um anel, então não depende só de cor. Não há opção para ligar ou desligar: vale para todos. O mapa é montado pelo **caminho percorrido**, e não pelo desenho do fluxograma; por isso funciona também nos fluxogramas em que passos se juntam (patách furtivo) ou voltam (divisão em sílabas): um passo que se repete aparece de novo, mais abaixo, cada vez que o leitor volta a ele (as chaves do React usam a posição no caminho). A lógica é pura e testada (`model/treeView.ts` abre a árvore, `model/mapLayout.ts` posiciona os itens, e `chooseAt`/`toggleBranch` em `walkthrough.ts`); sem dependência nova. Duas tentativas foram descartadas: uma árvore horizontal com todos os nós abertos (rolava para o lado no celular) e uma lista de cartões recuados (perdia o aspecto de mapa). **Tamanho:** o mapa é desenhado numa escala única e o CSS (`--s`) diz quantos pixels vale cada unidade: 13 px de texto em celulares de 390 px ou mais, 12 px nos menores (para o mapa caber sem barra de rolagem própria) e cerca de 15 px a partir de 640 px, na faixa dos outros textos da página (14 a 16 px); 18 px foi testado e ficou grande demais. A coluna dos ramos fechados é estreita (só "Sim/Não"), o que deixa as caixas dos passos mais largas. Um teste percorre os 5 fluxogramas reais até o resultado (com `no` nas primeiras respostas, para os laços darem a volta) e confere que o mapa fecha com um só "você está aqui" e sem chaves repetidas. Limite: os resultados mostram na caixa só a primeira frase; o texto completo fica no cartão do assistente.

### D-080 · Fluxograma das preposições inseparáveis (rascunho)
O módulo Preposições ganhou o fluxograma "Preposições inseparáveis: qual é, e por que a vogal dela mudou?", com o mesmo mapa mental dos outros (D-079). Ele tem duas partes. **1. Qual é:** olhar a primeira letra (bet, lamed ou kaf; se for o vav, "e", tirá-lo e olhar a seguinte, porque o vav pode vir antes da preposição, e o fluxograma volta ao começo); tirar a letra e ver se sobra uma palavra que existe; dizer qual das três é e o que ela quer dizer (Gesenius §102, via `level2/prefixes.ts`). **2. Por que a vogal é essa (Gesenius §102 d-e, §28 a, §35 n):** shevá = forma normal, sem artigo; hiriq = a letra seguinte tem shevá (ou é yod) e dois shevás não ficam juntos no começo da palavra; hatef na letra seguinte = a preposição copia a vogal do hatef (patach, segol ou qamets), sem precisar de artigo; qualquer outra vogal (patach, qamets, segol) = provavelmente o artigo se escondeu (o he caiu e a preposição ficou com a vogal dele; a letra seguinte ganha dagesh forte, exceto antes de alef e resh, onde o artigo é qamets). **Divergências em relação às anotações de estudo,** conferidas na fonte: (1) o shevá que faz a preposição virar hiriq é o da **primeira letra da palavra**, não o do artigo (o artigo tem patach); (2) a regra do hatef vale **com ou sem artigo** (be'emet, "em verdade", não tem artigo); (3) o atalho "sinal diferente de shevá = artigo escondido" tem exceções, que o fluxograma trata antes de concluir "artigo" (hiriq e hatef) e que ele **não cobre**: o qamets antes de alguns infinitivos (latet), de terminações de pronome (bachem, lahem) e de mah (§102 f-l). **Fica de fora o "de" (mem):** muitas palavras começam com um mem que é parte da palavra (por exemplo, os "luminares" de Gênesis 1:14), e a dica "tire a letra e veja o que sobra" erraria nelas. **A dica da letra tirada não é regra do Gesenius:** é um recurso didático escrito para o site e não cobre todos os casos; por isso o conteúdo é **rascunho** (`TODO(conteúdo)` no código e item em `docs/content-todo.md`) até uma revisão humana. Os exemplos de "Veja com palavras de verdade" não têm hebraico digitado: saem de Gênesis (OSHB, S-001); se a letra é prefixo ou parte da palavra vem da análise do OSHB (a parte é uma preposição cujo lema é uma letra só), e o porquê da vogal vem dos próprios sinais do texto. Há exemplos de shevá, hiriq, artigo escondido (também depois do vav), letra que é parte da palavra e palavra sem preposição; **não há exemplo de hatef** nos trechos de Gênesis do site (a regra está no fluxograma, sem palavra real para mostrar). Testes conferem que cada exemplo segue as setas do fluxograma e termina onde essa análise manda. **Ajuste junto:** a caixa do mapa passou a ter menos espaço interno no celular (`p-2.5`), porque os 16 px de antes tiravam largura e cortavam as pílulas "Sim/Não" do lado direito em telas de 390 px.

### D-081 · Override do eslint 10 nos plugins do `eslint-config-next`
O `npm install` mostrava 59 linhas de aviso ("ERESOLVE overriding peer dependency"): o `eslint-config-next@16.5.1` traz `eslint-plugin-import` (2.32.0, a última versão publicada, com peer até o eslint 9), `eslint-plugin-jsx-a11y` e `eslint-plugin-react` (peer até o 9.7), e nenhum declara suporte ao nosso `eslint@10.16.0` (exigido pela regra de usar a versão estável mais recente). Foi adicionado em `package.json` um `overrides` restrito a esses três plugins, apontando o peer `eslint` para o do projeto (`"$eslint"`). **Efeito medido:** 59 linhas de aviso viram 0; a árvore resolvida é a mesma (o `package-lock.json` não muda) e lint, tipos, 883 testes e o build continuam passando. **Cuidado:** o override **silencia o aviso, não prova compatibilidade**; se um desses plugins tiver uma incompatibilidade real com o eslint 10 que o lint do projeto não exercita, ela fica escondida. Alternativas descartadas: voltar para o eslint 9 (contra a regra de versões) e `legacy-peer-deps` no `.npmrc` (esconderia todos os conflitos futuros, inclusive os reais). **Quando remover:** assim que o `eslint-config-next` ou esses plugins declararem suporte ao eslint 10 (conferir a cada atualização do `eslint-config-next`, tirando o override e vendo se os avisos voltam).

