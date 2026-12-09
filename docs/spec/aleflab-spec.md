---
status: especificação viva (fonte única de verdade do produto)
leia-junto-com: ../../AGENTS.md, ../ROADMAP.md
---

> **Como usar este arquivo:** é a especificação do AlefLab. O `AGENTS.md` define *como trabalhar* (regras, git, arquitetura); este arquivo define *o que construir*. Em caso de conflito sobre **processo**, vale o `AGENTS.md`; sobre **produto/conteúdo**, vale este arquivo. Mudanças de escopo: registre em `docs/decisions.md` e atualize aqui. O texto abaixo foi escrito como instrução ("você é...") e continua válido como tal.

# Prompt: AlefLab, site de estudo de hebraico bíblico (Next.js + Tailwind 4 + shadcn/ui, MVVM)

Você é um engenheiro front-end sênior. Construa, do zero, o **AlefLab**, um site didático em **português do Brasil** para estudar e praticar hebraico bíblico. O conteúdo é organizado em **4 níveis** de aprendizado (seções 4.0 e 6.0). O primeiro conteúdo veio de uma aula sobre **divisão silábica** e **guturais** (seções 6.1 a 6.8) e hoje é um módulo do Nível 1. Trabalhe em fases (seção 9), entregando algo que roda ao final de cada uma.

## 0. Regras de trabalho (leia primeiro)

1. **Documentação oficial primeiro.** Antes de usar qualquer comando, API ou convenção de Next.js, Tailwind, shadcn/ui, React Flow, Vitest etc., consulte a documentação oficial da versão **estável atual** e siga-a. Não use comandos de memória e não fixe versões "de cabeça": use as que o gerador oficial instalar e anote as versões finais no README.
2. **Não invente conteúdo de hebraico; de onde ele vem (revisado em 2026-12-09, decisão D-031).**
   - **Conteúdo da aula (seções 6.1 a 6.8):** é a fonte para o que a aula cobre. Copie exatamente.
   - **Conteúdo dos níveis 1 a 4 além da aula:** é **rascunho**, escrito a partir de **fontes públicas sérias** registradas, com licença conferida, em `docs/sources.md`. Cada item cita sua fonte (`source`). **Nunca de memória**, nunca inventado e nunca "corrigido" por conta própria.
   - Todo item novo nasce com `status: "rascunho"` e é listado em `docs/content-todo.md`. Só passa a `"revisado"` depois de revisão humana. Enquanto houver rascunho, o site mostra um aviso.
   - Palavras, vogais (niqqud), significados e divisões silábicas seguem as mesmas regras. Texto hebraico com vogais exige revisão humana antes de publicar.
3. **Nome do produto: "AlefLab".** Use-o no título das páginas (`metadata`), no cabeçalho, no `package.json` (`name: "aleflab"`), no README e nas chaves de `localStorage` (prefixo `aleflab:`). Crie um logotipo simples só com texto (wordmark), sem imagens de terceiros.
4. Não adicione recursos fora do escopo sem perguntar. Se algo estiver ambíguo, escolha a opção mais simples, registre a decisão em `docs/decisions.md` e siga em frente.
5. **`AGENTS.md` e `CLAUDE.md` já existem neste repositório** e contêm as regras do projeto. Ao gerar o projeto com `create-next-app`, faça-o em um diretório temporário e **mescle** o resultado aqui, sem sobrescrever os arquivos existentes. Se o gerador produzir um `AGENTS.md` próprio, incorpore o conteúdo útil (orientações sobre a documentação do Next.js) **no `AGENTS.md` existente**, preservando todas as regras atuais.
6. **Público e linguagem.** Qualquer criança deve conseguir entender. Frases curtas, palavras simples em pt-BR, analogias do dia a dia, nada de jargão solto: todo termo técnico é explicado na primeira vez em que aparece, junto do nome hebraico quando houver. Tom acolhedor, sem infantilizar. **O site se explica sozinho:** nenhum texto pode supor conhecimento prévio da pessoa nem citar aula, vídeo, curso ou material que ela não tenha em mãos (por exemplo, "da aula").
7. **Contexto bíblico.** O objeto de estudo é o **hebraico bíblico**. Exemplos, palavras e frases vêm da Bíblia Hebraica, com a referência (livro, capítulo e versículo). Nada de hebraico moderno ou de uso cotidiano atual; quando uma forma bíblica diferir da moderna, ensine a bíblica.

## 1. Stack

- **Versões (política):** o projeto **inicia com todas as tecnologias na versão estável mais recente** (e, para o **Node.js, a versão LTS** ativa ou em manutenção; nunca *Current*, alpha, beta, canary ou RC). Isso vale para Next.js, React, TypeScript, Tailwind, shadcn/ui, Vitest, ESLint/Biome, bibliotecas de fluxograma e imagens Docker base. Procedimento: (1) consulte a documentação ou a página de releases oficial de cada tecnologia **no momento do scaffolding** (nada de versões de memória); (2) confirme a compatibilidade entre elas (ex.: requisito mínimo de Node do Next.js, versão de React exigida, suporte do shadcn/ui ao Tailwind 4); (3) se a versão mais nova de alguma tecnologia estiver incompatível com outra, escolha a versão estável mais recente **compatível** e registre em `docs/decisions.md` o motivo; (4) fixe o Node em `.nvmrc` e em `engines`, e use a mesma versão no `Dockerfile`; (5) registre a tabela final de versões em `docs/decisions.md` e no README. Dependências devem ficar **travadas** pelo lockfile; atualizações futuras via PR/commit próprio.
- **Next.js** (App Router) com **TypeScript estrito**.
- **Tailwind CSS v4** (configuração CSS-first: `@import "tailwindcss"` no CSS global; não crie `tailwind.config.js` a menos que a documentação oficial exija para algo específico).
- **shadcn/ui** (instale pelo CLI oficial; componentes ficam em `src/shared/ui`, ajustando o `components.json` se necessário).
- **Estado e persistência:** React hooks + um store leve (Zustand ou equivalente) **apenas** onde houver estado compartilhado. Persistência em `localStorage` atrás de uma interface (ver seção 3).
- **Diagramas/fluxogramas:** use `@xyflow/react` (React Flow) ou SVG puro, o que for mais simples e leve para fluxogramas de decisão estáticos. Justifique a escolha em `docs/decisions.md`.
- **Testes:** Vitest + Testing Library. Playwright é opcional (um smoke test por fase, se der tempo).
- **Qualidade:** ESLint (ou Biome), Prettier opcional, `tsc --noEmit` limpo, sem `any`.
- Gerenciador de pacotes: **pnpm** (se indisponível, npm).
- **Deploy portátil (sem acoplamento a provedor):** o projeto deve ser **compatível com Netlify**, mas **não pode depender de nenhum provedor específico**. Deve poder ser hospedado em AWS, Google Cloud, GitHub Pages, Netlify, Vercel ou **self-hosted com Docker/Kubernetes**, trocando apenas a etapa de deploy. A documentação oficial do Next.js descreve as opções (servidor Node.js, contêiner Docker, exportação estática e adaptadores); siga-a. Regras:
  - **Proibido:** pacotes/SDKs de um provedor (`@netlify/*`, `@vercel/*` etc.), arquivos de configuração de provedor no código-fonte (`netlify.toml`, `vercel.json`), variáveis de ambiente específicas de provedor e APIs que só existam em uma plataforma.
  - Como o AlefLab não precisa de backend, **projete-o para funcionar como exportação estática** (`output: "export"`, segundo a documentação) e confirme que `next build` gera o diretório estático sem recursos que exijam servidor. Se algum recurso exigir servidor, **pare e pergunte** antes de usá-lo.
  - Entregue também um **`Dockerfile`** de produção (multi-stage, usuário não-root) e **`docker-compose.yml`** de exemplo, seguindo as boas práticas descritas nos guias oficiais do Next.js e do Docker, além de manifestos **Kubernetes** simples (Deployment, Service e Ingress de exemplo) em `deploy/k8s/`.
  - Configuração por **variáveis de ambiente** (12-factor), com `.env.example`, sem segredos no repositório.
  - Documente no README, em `docs/deploy.md`, **uma receita curta por alvo**: Netlify (zero-config via repositório Git, conforme a documentação do Netlify), GitHub Pages (inclui `basePath` se necessário), AWS (ex.: S3 + CDN para o export estático), Google Cloud (ex.: Cloud Run com o contêiner) e Docker/Kubernetes. Verifique cada receita na documentação oficial do respectivo provedor antes de escrevê-la e cite as fontes.

## 2. Requisitos transversais

- **Idioma da interface:** pt-BR. O conteúdo hebraico é exibido em RTL.
- **Hebraico correto no navegador:**
  - Blocos hebraicos com `lang="he"` e `dir="rtl"` (componente `<Hebrew>` reutilizável).
  - Fonte que suporte **niqqud** (vogais, dagesh, shevá, hatefs, mapik, maqef): verifique na documentação do `next/font` e no catálogo de fontes qual tem o subset hebraico (candidatas: Cardo, Noto Serif Hebrew, Frank Ruhl Libre). **Teste com texto pontuado real** (seção 6) e mostre um print no README. Tamanho grande por padrão (≥ 1.5rem).
  - Prefira propriedades lógicas do Tailwind (`ms-`, `me-`, `ps-`, `pe-`, `text-start`) em vez de left/right quando o layout puder espelhar.
  - Texto hebraico **nunca** misturado em linha com português sem isolamento bidi (`<bdi>` ou o componente `<Hebrew inline>`).
- **Acessibilidade:** navegação por teclado, foco visível, contraste AA, `aria-*` nos cartões e quizzes, não depender só de cor (os destaques por cor da seção 6.4 também precisam de sublinhado/forma/rótulo).
- **Responsivo** (mobile primeiro) e **modo escuro**.
- **Desempenho:** conteúdo estático renderizado no servidor (Server Components) sempre que possível; `"use client"` só onde há interação.
- **Padrões de engenharia obrigatórios:** clean code, SOLID, padrões de projeto aplicáveis (sem superengenharia), TypeScript rigoroso e testes, conforme `docs/standards/engineering-standards.md`. O código deve ser legível e manutenível por qualquer desenvolvedor humano.
- **Sem backend** nesta versão. Todo o progresso fica no navegador.

## 3. Arquitetura MVVM (obrigatória)

Organize por **feature**, com três camadas bem separadas. Rotas em `src/app` são finas: só montam a View da feature.

```
src/
  app/                          # rotas (finas) e layouts
  features/
    flashcards/
      model/                    # tipos, regras puras, repositórios (interfaces)
      viewmodel/                # hooks useXxxViewModel (estado + ações)
      view/                     # componentes React (apresentação)
    quiz/
    flowcharts/
    reading/                    # leitura de versículos com camadas e destaques
    lessons/                    # resumo da aula (conteúdo estático)
    timeline/                   # história (ver 6.7)
    progress/                   # painel de progresso
  shared/
    ui/                         # componentes shadcn
    components/                 # <Hebrew>, layout, etc.
    lib/                        # utilitários puros
    infra/                      # adaptadores (localStorage, relógio)
  content/                      # dados estáticos tipados (JSON/TS): cartões, quizzes, versículos, lições
```

**Regras (verificáveis, escreva-as no `AGENTS.md` e faça o lint/CI reforçar quando possível, ex.: `no-restricted-imports`):**

- **Model:** TypeScript puro. **Não importa React, Next nem `window`.** Contém entidades, regras de negócio (ex.: agendamento da repetição espaçada, correção de quiz) e **interfaces de repositório** (ex.: `ProgressRepository`).
- **ViewModel:** hooks (`useFlashcardsViewModel`, `useQuizViewModel`…). Guardam estado de tela, expõem **dados prontos para exibir** e **ações** (`flip()`, `answer(choice)`). **Sem JSX**, sem acesso direto a `localStorage` (usa o repositório injetado). Recebem dependências por parâmetro/contexto para facilitar teste.
- **View:** componentes **burros**: recebem o que o ViewModel expõe e disparam as ações. Sem regra de negócio, sem `localStorage`, sem cálculo de domínio.
- **Infra:** implementa as interfaces do Model (ex.: `LocalStorageProgressRepository`). Trocar por uma API no futuro não deve tocar em Model nem View.
- Dependência só no sentido **View → ViewModel → Model**; `infra` implementa Model. Nenhum import no sentido contrário.
- **Testes:** Model e ViewModel com testes unitários (Vitest; ViewModels com `renderHook`). Views só com testes de renderização/interação essenciais.

## 4. Funcionalidades (escopo)

As funcionalidades 4.1 a 4.7 aplicam-se **a cada módulo** da estrutura descrita em 4.0.

### 4.0 Estrutura em 4 níveis (prioridade 1)
O estudo é uma trilha de 4 níveis. Cada nível tem módulos; cada módulo tem lição, baralho(s), quiz e, quando houver regra de decisão, fluxograma. A **navegação é livre** (a ordem é só sugerida na trilha); cada módulo mostra seu progresso.

| Nível | Objetivo | Módulos previstos |
|---|---|---|
| **1. Alfabetização** | Reconhecer, escrever e pronunciar o hebraico | Alfabeto (22 letras, nomes, sons, formas finais) · Tipos de consoantes (guturais, begadkefat, outras) · Vogais (niqqud, shevá, hatefs) · Marcadores (dagesh, mapik, maqef, sof pasuk, pontos do shin e do sin) · **Sílabas e guturais** (a aula, seções 6.1 a 6.8) |
| **2. Formação de palavras** | Entender vocabulário, preposições, artigos e a estrutura da palavra | Vocabulário por tema · Artigo · Marcador de objeto direto (אֵת) · Preposições (incluindo as inseparáveis) · Conjunções · Gênero e número básicos |
| **3. Gramática bíblica** | Compreender substantivos, verbos, raízes e construções sintáticas | Substantivos · Verbos · Raízes trilíteras · Construções sintáticas |
| **4. Leitura e interpretação** | Ler passagens bíblicas e analisar o texto original | Leitura com camadas (Gênesis 1:14-15, seção 6.4) · Análise palavra por palavra (raiz, forma, função) · Mais passagens |

- **Pronunciar:** como o áudio está fora do escopo (4.8), é o som descrito de forma simples mais a transliteração (convenção simples da seção 6: `ruach`, `sha'ul`).
- **Escrever:** reconhecer a forma certa da letra, diferenciar letras parecidas e, havendo fonte, a ordem dos traços. Não há tela de escrita à mão.
- **Glossário e vocabulário** crescem ao longo dos níveis, não ficam só no fim.
- **Aviso de rascunho:** o módulo com `status: "rascunho"` mostra um aviso visível (decisão D-031).

### 4.1 Flash cards com repetição espaçada (prioridade 1)
- Baralhos por tema (seção 6.5). Cartão com frente/verso, virar com clique/Espaço/Enter.
- Após virar: **Errei / Difícil / Acertei / Fácil**. Use um esquema **Leitner de 5 caixas** com intervalos de 1, 2, 4, 8 e 16 dias (errou → volta à caixa 1; acertou → sobe uma caixa). Documente a escolha em `docs/decisions.md`; a lógica é pura e testada (relógio injetável).
- Fila do dia ("para revisar hoje"), contador por baralho, opção "estudar tudo mesmo fora do prazo".
- Cada cartão guarda: caixa atual, próxima revisão, acertos/erros.

### 4.2 Quiz e exercícios (prioridade 1)
- Tipos: **múltipla escolha**, **verdadeiro/falso**, **"divida a palavra"** (o usuário clica nos pontos de corte entre as letras/sílabas e o sistema corrige e explica) e **"contar vogais"**.
- Feedback imediato com explicação (campo `explanation` nos dados).
- Ao final: nota, e **os erros viram cartões** do baralho "Meus erros".
- Dados do quiz vêm da seção 6.6.

### 4.3 Leitura de versículo com camadas (prioridade 1)
- Gênesis 1:14-15 (seção 6.4) com **chaves liga/desliga**: vogais (niqqud), transliteração, tradução, **destaques por categoria** (patach furtivo, bet com/sem dagesh, artigo definido, gutural, maqef).
- Clicar numa palavra abre painel (Sheet/Popover do shadcn) com: leitura, divisão silábica, e "o que observar".
- Modo "ler primeiro sem ajuda, depois conferir".

### 4.4 Fluxogramas de decisão (prioridade 2)
Fluxogramas estáticos e navegáveis (zoom/arrastar se usar React Flow), um por regra:
1. **Como dividir uma palavra em sílabas** (os 5 passos da seção 6.1).
2. **O shevá é mudo ou vocal?**
3. **Há gutural? O que muda?** (as 3 regras da seção 6.2).
4. **Como ler uma gutural final** (patach furtivo).
Os nós e arestas vêm de dados (`content/flowcharts/*.ts`), não de JSX solto.

### 4.5 Páginas de lição e glossário (prioridade 2)
- Resumo estruturado da aula (seção 6.1-6.3) como páginas MDX/TSX estáticas, com caixas de destaque (dica, atenção, exceção), tabelas e exemplos em `<Hebrew>`.
- Glossário pesquisável com os termos da seção 6.8.

### 4.6 Painel de progresso (prioridade 2)
- Cartões por caixa, acertos do quiz, sequência de dias estudando, o que está fraco.

### 4.7 Linha do tempo / história (prioridade 3, ver 6.7)

### 4.8 Fora do escopo agora
Áudio de pronúncia, contas de usuário, backend, i18n para outros idiomas. Deixe os pontos de extensão (interfaces) prontos, sem implementar.

## 5. Modelos de dados (guia; refine conforme necessário)

```ts
type Category = "patach-furtivo" | "bet-dagesh" | "artigo" | "gutural" | "maqef";

interface Word {            // uma palavra hebraica com tudo de que a UI precisa
  id: string;
  hebrew: string;           // com niqqud
  translit: string;
  translation?: string;     // pt-BR
  syllables?: { text: string; kind: "aberta" | "fechada" }[]; // curadas à mão (ver 6.1)
  notes?: string;
}

interface Card { id: string; deckId: string; front: string; back: string; kind: "vocab" | "concept"; }

interface CardProgress { cardId: string; box: 1|2|3|4|5; dueAt: string; right: number; wrong: number; }

type Question =
  | { id: string; type: "mcq"; prompt: string; options: string[]; answer: number; explanation: string }
  | { id: string; type: "tf"; prompt: string; answer: boolean; explanation: string }
  | { id: string; type: "split"; word: Word; explanation: string }
  | { id: string; type: "count-vowels"; word: Word; answer: number; explanation: string };

interface Verse { ref: string; words: (Word & { category?: Category; observe?: string })[]; translationPt: string; }
```

```ts
type ContentStatus = "rascunho" | "revisado";

interface Source { id: string; citation: string; url?: string; license: string } // registro em docs/sources.md

interface Module {
  id: string;
  levelId: "nivel-1" | "nivel-2" | "nivel-3" | "nivel-4";
  title: string;
  summary: string;                // linguagem simples (seção 0, item 6)
  status: ContentStatus;
  sourceIds: string[];            // ids em docs/sources.md; vazio só para a aula (seção 6.1 a 6.8)
  deckIds: string[];
  quizIds: string[];
}

interface Level { id: Module["levelId"]; order: number; title: string; goal: string } // os módulos do nível vêm de Module.levelId
```
Os ids de cartões, baralhos, perguntas e quizzes já existentes **nunca são renomeados** (o progresso salvo no navegador depende deles); só títulos e agrupamento mudam.

**Divisão silábica no MVP:** use as divisões **curadas à mão** nos dados (seção 6.1). Um divisor automático de sílabas a partir de Unicode é um *stretch goal* (fase 6): se for implementado, use a tabela oficial do bloco Unicode Hebraico (U+0590–U+05FF) para identificar vogais, shevá, hatefs, dagesh, maqef e sof pasuk, e **valide contra todos os exemplos da seção 6** em testes. Em caso de divergência, os dados curados vencem.

## 6. Conteúdo (fonte única de verdade)

> Conteúdo da aula. Use exatamente estes textos hebraicos com niqqud. Explicações em pt-BR podem ser reescritas, mas sem mudar o sentido. Revisão humana do hebraico antes de publicar.

### 6.0 Mapa do conteúdo
- **Conteúdo da aula** (este arquivo, 6.1 a 6.8): 6.1 a 6.3, 6.5, 6.6 e 6.8 formam o módulo **Sílabas e guturais**, do Nível 1; 6.4 é o texto do Nível 4 (Leitura); 6.7 é a história.
- **Conteúdo novo** (níveis 1 a 4): vem de `docs/sources.md`, entra como rascunho (seção 0, item 2) e cada item guarda a sua `source` e o seu `status`. A lista de módulos está em 4.0.

### 6.1 Divisão silábica

- Há dois tipos de sílaba: **aberta** (consoante + vogal, CV) e **fechada** (consoante + vogal + consoante, CVC). Analogia didática: sanduíche aberto/fechado.
- Toda sílaba **começa com consoante** e tem **exatamente uma vogal**. Logo, **nº de vogais = nº de sílabas**. (Contexto histórico: o texto original só tinha consoantes; as vogais foram acrescentadas depois como guia de pronúncia.)
- **Shevá** e **semivogais (shevás compostos / hatefs)** **não** contam como vogais.
- Método em 5 passos: (1) contar as vogais; (2) começar pelo fim da palavra, pois a última consoante fecha a última sílaba; (3) voltar até a consoante que abre essa sílaba; (4) consoante com vogal própria abre sílaba nova, e sem vogal fecha a anterior; (5) classificar: termina em vogal = aberta, termina em consoante = fechada.
- Pistas: **shevá mudo** no meio da palavra marca o fim da sílaba; **shevá no início** da palavra é pronunciado (som vocálico curto) e a sílaba é aberta; **dagesh forte** dobra a letra e **divide a sílaba** nela.
- Exceção: **ה (sem mapik) ou א no fim da palavra** não são pronunciados; a sílaba, apesar de fechada no papel, **soa e se comporta como aberta** (prefere vogal longa, como o kamatz).
- O hebraico prefere palavras curtas; 4 sílabas já é uma palavra longa.

Exemplos curados (hebraico · leitura · divisão · tipos):

| Hebraico | Leitura | Divisão | Tipos | Observação |
|---|---|---|---|---|
| אָב | av | av | F | bet sem dagesh = v · "pai" |
| בֵּן | ben | ben | F | "filho" |
| בַּת | bat | bat | F | "filha" |
| אִישׁ | ish | ish | F | "homem" |
| נָשִׁים | nashim | na · shim | A + F | mem final |
| אַלְמָנָה | almana | al · ma · na | F + A + A | shevá mudo no lamed |
| שֶׁקֶל | shekel | she · kel | A + F | |
| שָׁאוּל | sha'ul | sha · ul | A + F | |
| נִמְצָא | nimtsa | nim · tsa | F + F* | *alef final mudo, soa aberta |
| מְרַחֶפֶת | merachefet | me·ra · che · fet | A + A + F | pe sem dagesh = f; 3 vogais |
| אֱלֹהִים | elohim | e·lo · him | A + F | hatef segol não conta |
| יַבְדֵּל | yavdel | yav · del | F + F | bet sem dagesh = v |
| בֹּקֶר | boker | bo · ker | A + F | |
| הַשָּׁמַיִם | hashamayim | hash · sha · ma · yim | F + A + A + F | dagesh forte divide |
| לַיְלָה | laila | lai · la | F + A* | *he final mudo |

### 6.2 Guturais

Letras: **א ה ח ע** e, com ressalvas, **ר** (às vezes segue o comportamento de gutural, às vezes não). Três regras:

1. **Rejeitam o dagesh forte.** Onde a gramática pediria dagesh (ex.: artigo definido), há **compensação**: a vogal do artigo se alonga. Ex.: הַשָּׁמַיִם (com dagesh no shin) × הָאָרֶץ (kamatz alongado, sílaba aberta). Sílabas abertas preferem vogais longas; fechadas, curtas.
2. **Preferem vogais de classe A** (patach, kamatz). É tendência, não lei. Inclui o **patach furtivo**: aparece quando **ח ou ע** (e **ה com mapik**) é a **última letra**; é lido **antes** da consoante (exceção à ordem consoante → vogal).
   - רוּחַ ru-ach (não "ru-ha") · רָקִיעַ ra-ki-a(ch) (ayin mudo, patach presente) · נֹחַ no-ach · גָּבֹהַּ ga-vo-ah (he com mapik).
   - **Mapik:** ponto dentro do ה final indica que é **consoante pronunciada** (aspirada), não uma letra muda de apoio vocálico (*mater lectionis*).
3. **Nunca levam shevá simples**; levam **shevá composto (hatef)**, porque a gutural precisa ser pronunciada: hatef patach (עֲ, "a" curto), hatef segol (עֱ, "e" curto, ex.: אֱלֹהִים), hatef kamatz (עֳ, "o" curto). Dica reversa: se há um shevá composto, a letra é uma gutural. Hatef **não conta** como vogal na divisão.

### 6.3 Dicas de leitura
- Pontuação vocálica é **guia de pronúncia**: não altera a forma escrita nem o significado.
- A mesma palavra pode ter pronúncias diferentes conforme a posição na frase (ex.: bet com/sem dagesh em "ben" / "u-ven").

### 6.4 Leitura: Gênesis 1:14-15

Texto (copie exatamente):

- **v. 14:** וַיֹּאמֶר אֱלֹהִים יְהִי מְאֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהַבְדִּיל בֵּין הַיּוֹם וּבֵין הַלָּיְלָה וְהָיוּ לְאֹתֹת וּלְמוֹעֲדִים וּלְיָמִים וְשָׁנִים׃
- **v. 15:** וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהָאִיר עַל־הָאָרֶץ וַיְהִי־כֵן׃

Tradução livre (pt-BR): "E disse Deus: haja luminares no firmamento dos céus para separar o dia da noite; e sirvam de sinais, para estações, dias e anos, e sirvam de luminares no firmamento dos céus para iluminar sobre a terra. E assim foi."

Destaques (palavra · categoria · o que observar):

| Palavra | Categoria | Leitura | O que observar |
|---|---|---|---|
| בִּרְקִיעַ (v.14 e v.15) | patach-furtivo | bir·ki·a(ch) | ayin final mudo, mas o patach é lido antes da gutural |
| בֵּין / וּבֵין | bet-dagesh | ben · u·ven | mesma palavra ("entre"); na 2ª a partícula וּ ("e") vem antes e o bet perde o dagesh (soa v) |
| הַשָּׁמַיִם · הַיּוֹם · הַלָּיְלָה | artigo | ha·sha·ma·yim · ha·yom · ha·lai·la | artigo ha- + dagesh forte na letra seguinte |
| הָאָרֶץ | gutural (+ artigo) | ha·a·retz | alef rejeita dagesh; artigo alonga para kamatz |
| אֱלֹהִים | gutural | e·lo·him | hatef segol; 2 sílabas |
| וּלְמוֹעֲדִים | gutural | u·le·mo·a·dim | ayin com hatef patach |
| עַל־ · וַיְהִי־ | maqef | al-ha·a·retz · vai·hi-chen | hífen hebraico une as palavras |

Comentários da aula (fora desses versículos, sem destaque no texto): o **marcador de objeto direto אֵת** (*et*) apareceu 4 vezes ligado à palavra seguinte pelo maqef; várias palavras com **artigo**; curiosidade: no relato do sol e da lua o texto **não os nomeia** (fala do "luminar grande" e do "luminar pequeno"), o que é lido como crítica indireta ao paganismo da época.

### 6.5 Baralhos de flash cards (sementes)

**Baralho "Vocabulário da aula"** (frente hebraico → verso: leitura + significado):
אָב (av, pai) · בֵּן (ben, filho) · בַּת (bat, filha) · אִישׁ (ish, homem) · נָשִׁים (nashim, mulheres) · אַלְמָנָה (almana, viúva) · שֶׁקֶל (shekel, siclo) · שָׁאוּל (sha'ul, Saul) · מֶלֶךְ (melech, rei) · שָׁלוֹם (shalom, paz) · רוּחַ (ruach, espírito/vento) · רָקִיעַ (rakia, firmamento) · בֵּין (ben, entre) · הָאָרֶץ (ha'aretz, a terra) · הַשָּׁמַיִם (hashamayim, os céus) · אֱלֹהִים (Elohim, Deus) · לַיְלָה (laila, noite) · יוֹם (yom, dia). *(Significados revisados por humano antes de publicar.)*

**Baralho "Conceitos"** (pergunta → resposta): tipos de sílaba; o que é sílaba aberta/fechada; o que não conta como vogal; função do dagesh forte; o que é shevá mudo × vocal; as 3 regras das guturais; o que é patach furtivo e em que letras ocorre; o que é mapik; para que serve o hatef; exceção do ה/א finais; o que é maqef.

### 6.6 Quiz (sementes, com gabarito)

**Divida e classifique:** מֶלֶךְ → me·lech (A+F), 2 vogais · שָׁלוֹם → sha·lom (A+F), 2 · מִדְבָּר → mid·bar (F+F, shevá mudo fecha "mid"), 2 · מַלְכָּה → mal·ka (F + "aberta", he final mudo), 2 · הָאָדָם → ha·a·dam (A+A+F; o alef gutural faz o artigo alongar), 3.

**Perguntas:**
1. Por que shevá e hatef não entram na contagem de vogais? → Não têm peso para formar sílaba sozinhos: o shevá mudo só marca fim de sílaba e o hatef é semivogal.
2. Qual o papel do dagesh forte na divisão silábica? → Dobra a letra e divide a sílaba nela.
3. Por que הָאָרֶץ tem kamatz sob o artigo e não patach + dagesh? → O alef rejeita dagesh forte; compensa-se alongando a vogal e a sílaba fica aberta.
4. Em רוּחַ, em que ordem lemos? → Primeiro o patach, depois a gutural (ru-ach).
5. Se vejo um shevá composto, o que concluo? → A letra é uma gutural.
6. O que o mapik indica no ה final? → Que é consoante pronunciada (aspirada), não letra muda.

### 6.7 História (linha do tempo)
Use **somente** o que a aula afirma: o hebraico foi escrito originalmente só com consoantes; a pontuação vocálica foi acrescentada depois como guia de pronúncia; consoantes como ה/א/ו/י funcionaram como *matres lectionis*. **Qualquer outro fato histórico exige pesquisa em fonte confiável, citada na própria página**; sem fonte, não publique. Deixe a linha do tempo extensível por dados.

### 6.8 Glossário
Sílaba aberta · sílaba fechada · shevá mudo/vocal · shevá composto (hatef) · dagesh forte · patach furtivo · mapik · *mater lectionis* · maqef · artigo definido · gutural · marcador de objeto direto (אֵת).

## 7. Qualidade e critérios de aceite

- `pnpm build`, `pnpm lint` e `tsc --noEmit` passam sem erros; testes de Model e ViewModel passam.
- **Portabilidade:** o build estático é servido corretamente por um servidor web comum (ex.: Nginx em contêiner), e `grep` por nomes de provedores (`netlify`, `vercel`) no código-fonte (fora de `docs/`) não retorna nada.
- Nenhum arquivo em `model/` importa React/Next/`window`; nenhum `view/` acessa `localStorage` ou regra de domínio (reforçado por lint).
- O texto hebraico da seção 6 aparece **idêntico** (com todos os sinais) em desktop e mobile, na fonte escolhida.
- Navegação 100% por teclado nos flash cards e no quiz.
- Lighthouse (mobile): Acessibilidade ≥ 95 nas páginas principais.
- README com: como rodar, estrutura MVVM, como adicionar conteúdo (novo baralho/quiz/versículo), como fazer deploy (link para `docs/deploy.md`), versões instaladas e pendências de conteúdo.

## 8. Entregáveis

Código no repositório, `README.md`, `AGENTS.md` com as regras da seção 3, `docs/decisions.md`, `docs/deploy.md`, `Dockerfile`, `docker-compose.yml`, `deploy/k8s/`, `docs/sources.md` (fontes e licenças do conteúdo), e uma lista `docs/content-todo.md` com tudo que precisa de revisão humana (principalmente hebraico com niqqud e significados).

## 9. Fases (entregue e valide cada uma antes da próxima)

1. **Fundação:** projeto Next.js + Tailwind 4 + shadcn, layout, tema claro/escuro, `<Hebrew>`, fonte testada com niqqud, estrutura MVVM, lint de fronteiras, repositório de progresso (interface + localStorage).
2. **Flash cards** com Leitner, baralhos da seção 6.5, testes de Model/ViewModel.
3. **Quiz** (mcq, tf, contar vogais, "divida a palavra") + "Meus erros" → baralho.
4. **Currículo** (ajuste do que existe, sem hebraico novo): níveis, módulos e lições; trilha na home; baralhos e quizzes agrupados por módulo; aviso de rascunho; o conteúdo da aula vira o módulo "Sílabas e guturais".
5. **Nível 1, Alfabetização:** alfabeto, tipos de consoantes, vogais e marcadores (lições, baralhos e quiz) e os 4 fluxogramas da seção 4.4.
6. **Nível 2, Formação de palavras:** vocabulário, artigo, objeto direto, preposições, conjunções, gênero e número; glossário pesquisável.
7. **Nível 3, Gramática bíblica:** substantivos, verbos, raízes e construções sintáticas (provavelmente em duas fases).
8. **Nível 4, Leitura e interpretação:** leitura com camadas (Gênesis 1:14-15), análise palavra por palavra e mais passagens.
9. **Progresso** por nível e módulo; linha do tempo só com fonte citada; (opcional) divisor automático de sílabas validado contra a tabela 6.1.
10. **Acabamento e portabilidade:** acessibilidade, desempenho, README, `Dockerfile`, manifestos K8s, `docs/deploy.md` e verificação do build estático. Valide que o mesmo build roda em contêiner local e é aceito pelo Netlify, sem alterar o código.

Ao terminar cada fase, resuma o que foi feito, o que ficou pendente e quaisquer decisões que precisem da minha aprovação.
