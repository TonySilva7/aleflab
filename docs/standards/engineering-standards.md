# Padrões de engenharia do AlefLab

**Meta:** o código deve ser escrito como por um especialista e ser **legível e manutenível por qualquer outro desenvolvedor humano**, sem precisar de quem o escreveu para explicá-lo. Este documento é **obrigatório** (referenciado pelo `AGENTS.md`). Na dúvida entre "esperto" e "óbvio", escolha o óbvio.

> **Equilíbrio:** princípios existem para reduzir custo de mudança, não para criar cerimônia. **Não** crie abstração, interface, padrão ou camada sem um motivo concreto presente no código (YAGNI). Todo padrão usado deve ser explicável em uma frase. Padrões de projeto que a spec já exige (MVVM, Repository) são o ponto de partida; os demais só entram quando resolvem um problema real.

## 1. Clean Code

**Nomes**
- Nomes que revelam intenção e pertencem ao domínio: `scheduleNextReview`, `isSyllableClosed`, `wordsDueToday`. Evite `data`, `info`, `tmp`, `handle`, `util`, `manager`, `helper`.
- Funções são verbos (`calculateBox`, `parseVerse`); tipos e componentes são substantivos; booleanos começam com `is`, `has`, `can`, `should`.
- Linguagem ubíqua do domínio, em inglês no código: `syllable`, `guttural`, `niqqud`, `dagesh`, `flashcard`, `review`. Mantenha o mesmo termo para o mesmo conceito em todo o projeto; o glossário da spec (6.8) é a referência.
- Sem abreviações obscuras; sem prefixos húngaros (`strName`, `IFoo`).

**Funções**
- Fazem **uma coisa**, no mesmo nível de abstração. Preferem poucos parâmetros (≤ 3; acima disso, um objeto tipado).
- Sem *flag arguments* booleanos que mudam o comportamento (separe em duas funções).
- Retorno antecipado (*guard clauses*) em vez de `if/else` aninhado; no máximo 2 níveis de indentação lógica.
- Funções puras sempre que possível; efeitos colaterais isolados e nomeados.
- Tamanho é sintoma, não regra: se precisa rolar a tela para entender, divida. Referência: função ≲ 30 linhas, arquivo ≲ 250 linhas, componente ≲ 150 linhas.

**Comentários e documentação**
- Código que se explica; comentário explica o **porquê**, nunca o **o quê**. Sem código comentado e sem `TODO` sem dono (`// TODO(conteúdo): …` é permitido e rastreado).
- TSDoc nas APIs públicas do **Model** e nos tipos de domínio (o contrato, exemplos, invariantes).
- Regras de domínio não óbvias (ex.: "ה final não é pronunciado") ficam em **nome + teste + referência à spec**, não em comentário solto.

**Outras práticas**
- **Sem números e strings mágicos:** constantes nomeadas (`LEITNER_INTERVALS_IN_DAYS`).
- **DRY com bom senso:** duplicação acidental se unifica; duplicação *aparente* não. Regra de três antes de abstrair.
- **KISS** e **YAGNI:** a solução mais simples que atende o requisito atual.
- **Lei de Deméter:** não encadeie acessos (`a.b.c.d()`); peça ao colaborador o que precisa.
- **Composição sobre herança.** Sem hierarquias de classes profundas.
- **Imutabilidade por padrão** (`const`, `readonly`, `ReadonlyArray`, atualizações sem mutar).
- **Um nível de abstração por arquivo/função**; código de alto nível lê como uma narrativa.
- **Boy Scout Rule:** deixe o trecho que você tocou um pouco melhor, sem ampliar o escopo da tarefa.

## 2. SOLID aplicado a este projeto

| Princípio | Como se aplica aqui |
|---|---|
| **S**ingle Responsibility | Um módulo, uma razão para mudar. Ex.: o agendamento Leitner não conhece `localStorage`; a View não conhece Leitner; o repositório não conhece a UI. |
| **O**pen/Closed | Estenda por **dados e composição**, sem editar código estável. Ex.: novo tipo de questão = nova entrada no registro de *question handlers*; novo baralho = novo arquivo em `content/`; novo algoritmo de revisão = nova implementação da interface `ReviewScheduler`. |
| **L**iskov Substitution | Qualquer implementação de uma interface (ex.: `ProgressRepository`) deve ser substituível sem quebrar quem a usa; o mesmo contrato de teste roda em todas (`InMemory`, `LocalStorage`). |
| **I**nterface Segregation | Interfaces pequenas e focadas por consumidor (`CardProgressReader`, `CardProgressWriter`) em vez de uma interface gorda. Props de componente: só o que o componente usa. |
| **D**ependency Inversion | Model define as interfaces; infra as implementa; ViewModels recebem dependências por parâmetro/contexto. Nada de `new LocalStorageRepository()` dentro de regra de negócio. Relógio (`Clock`) e aleatoriedade também são injetáveis. |

## 3. Padrões de projeto aplicáveis (quando houver necessidade real)

- **Repository** (persistência atrás de interface) e **Adapter** (infra implementando as portas do Model): já exigidos.
- **Strategy:** algoritmos intercambiáveis (agendamento de revisão, correção por tipo de questão).
- **Factory / Builder:** criação de objetos de domínio e de dados de teste (`aCard()`, `aQuestion()`).
- **Observer/Pub-Sub** via o store (Zustand ou equivalente), sem reinventar.
- **Registry / mapa de handlers** em vez de cadeias de `if/switch` que crescem a cada novo tipo.
- **Ports & Adapters (hexagonal)** como visão geral: Model no centro, UI e infra nas bordas.
- **Value Objects** para conceitos com regras (`Box`, `DueDate`) quando evitam *primitive obsession*.
- Evite padrões "de livro" sem problema real (Singleton global, Service Locator, herança para reuso).

## 4. TypeScript

- `strict: true`; sem `any` (use `unknown` + *narrowing*), sem `as` para "calar" o compilador, sem `@ts-ignore` (use `@ts-expect-error` com motivo, em último caso).
- **Modele o domínio com tipos:** *discriminated unions* para estados e variantes (`type Question = { type: "mcq" … } | { type: "tf" … }`), tipos de ID distintos quando fizer sentido, `readonly` em dados de domínio.
- Torne estados inválidos irrepresentáveis; valide na **borda** (conteúdo estático, `localStorage`) e confie nos tipos dentro.
- Exports nomeados (exceto onde o framework exige `default`, como `page.tsx`); sem *barrel files* que escondam dependências circulares.
- Sem dependências circulares entre módulos (verificadas por lint).

## 5. Tratamento de erros

- Erros esperados do domínio viram **valores** (`Result`/união discriminada), não exceções espalhadas; exceções são para o inesperado.
- Falhe cedo e com mensagem útil (o que, onde, o que fazer). Nunca engula erros em silêncio (`catch {}` vazio proibido).
- Dados corrompidos no `localStorage`: o repositório se recupera (valores padrão) e **não** derruba a UI.
- Mensagens para o usuário em pt-BR, claras e sem jargão.

## 6. React e Next.js (conferido na documentação oficial)

- **Componentes e hooks são puros** e idempotentes: sem efeitos colaterais durante a renderização, sem mutar props/estado, sem chamar componentes como funções, e hooks só no topo e em componentes/hooks (Rules of React: https://react.dev/reference/rules).
- **Evite `useEffect` desnecessário** (https://react.dev/learn/you-might-not-need-an-effect): derive valores durante a renderização, coloque lógica de ação do usuário no *event handler*, use `key` para resetar estado. Efeito só para sincronizar com sistemas externos.
- **Estado derivado não vira estado:** guarde o mínimo (ex.: o `id` selecionado) e calcule o resto.
- **Server Components por padrão; `"use client"` só nas folhas interativas** e o mais perto possível delas (https://nextjs.org/docs/app/getting-started/server-and-client-components). Passe ao componente cliente apenas os campos de que ele precisa.
- ViewModels são hooks e, portanto, vivem no lado cliente; a View que os usa é Client Component. Conteúdo estático e lições ficam em Server Components.
- Componentes pequenos, com **props tipadas e mínimas**; composição por `children`; sem *prop drilling* profundo (use contexto/ViewModel).
- Não use `useMemo`/`useCallback` por reflexo; só para trabalho caro medido ou identidade estável exigida.
- Acessibilidade faz parte do componente: elementos semânticos, rótulos, foco, teclado.
- Tailwind: classes organizadas e legíveis; extraia **componentes** (não `@apply` em excesso); variantes com a convenção do shadcn/ui (`cva`/`cn`); tokens de tema em vez de cores soltas.

## 7. Testes

- **Pirâmide:** muitos testes unitários de Model e ViewModel; poucos de View; um *smoke test* e2e por fase (opcional).
- Teste **comportamento**, não implementação. Nomes que dizem a regra: `moves card to box 1 when the answer is wrong`.
- **AAA** (Arrange, Act, Assert), um conceito por teste; sem lógica condicional dentro do teste.
- **Determinísticos:** relógio, aleatoriedade e armazenamento injetados; nada de `Date.now()` solto no domínio.
- Dados de teste por *builders*/factories; sem copiar objetos gigantes. Contrato compartilhado para implementações de uma mesma interface (Liskov).
- Bug corrigido = teste que falhava antes. Cobertura é sinal, não meta: foque nas regras de domínio (Leitner, correção de quiz, validação de dados de conteúdo).

## 8. Estrutura e organização

- Organização **por feature** (spec §3); código que muda junto fica junto. `shared/` só abriga o que é realmente compartilhado por ≥ 2 features.
- Arquivos pequenos e coesos; um conceito principal por arquivo; nome do arquivo = nome do export principal.
- Dependências sempre apontam para dentro (View → ViewModel → Model). Reforçado por lint.
- Sem código morto, sem *feature flags* esquecidas, sem arquivos "misc/utils" genéricos.

## 9. Ferramentas que reforçam o padrão (configurar na Fase 1)

Configure e rode no CI/local; prefira **erro** para o que quebra arquitetura e **aviso** para estilo. Confira os nomes exatos das regras na documentação oficial de cada ferramenta.

- TypeScript `strict`; ESLint (ou Biome) com regras do React/Hooks e do Next.js.
- Limites de complexidade e tamanho como **avisos** (ex.: complexidade ciclomática, linhas por função, número de parâmetros).
- Proibição de dependências circulares e de imports que violem as camadas MVVM.
- `consistent-type-imports`/equivalente, `no-explicit-any`, `no-floating-promises` (se aplicável).
- Formatação automática (Prettier ou Biome) para eliminar discussões de estilo.

## 10. Checklist de revisão (use antes de finalizar qualquer tarefa)

- [ ] Um desenvolvedor novo entende o trecho **sem perguntar**? Nomes e estrutura contam a história?
- [ ] Cada função/módulo tem **uma responsabilidade**? Alguma coisa mistura camadas (UI + regra + persistência)?
- [ ] Dependências apontam para a direção certa e são injetadas? Algum `new` ou acesso global escondido?
- [ ] Há abstração **sem uso real**? Há duplicação que merece nome?
- [ ] Tipos modelam o domínio (sem `any`, sem `as` para silenciar, estados inválidos irrepresentáveis)?
- [ ] Erros esperados tratados como valores; nenhum `catch` vazio?
- [ ] Componentes puros, sem `useEffect` desnecessário, `"use client"` só onde precisa?
- [ ] Testes cobrem a regra nova e falham se ela quebrar? São determinísticos?
- [ ] Acessibilidade e responsividade conferidas?
- [ ] Docs atualizadas (README, decisions, ROADMAP, content-todo)?

## Referências
- React: Rules of React, You Might Not Need an Effect (react.dev)
- Next.js: Server and Client Components (nextjs.org/docs)
- Clássicos (princípios, não regras de ferro): *Clean Code* (R. C. Martin), *Clean Architecture* (R. C. Martin), *Refactoring* (M. Fowler), *Design Patterns* (GoF), *A Philosophy of Software Design* (J. Ousterhout)
