# AlefLab

Curso didático de **hebraico bíblico** em 4 níveis, pensado para que qualquer criança entenda: lições, flash cards com repetição espaçada, quizzes, fluxogramas e leitura de versículos de Gênesis com camadas. O contexto é sempre bíblico, a interface é em pt-BR e o site é 100% estático (sem servidor, sem conta: o progresso fica no navegador de cada pessoa).

## O que tem no site

| Nível | Módulos |
|---|---|
| **1. Alfabetização** | Alfabeto, Tipos de consoantes, Vogais, Marcadores (com o dagesh forte e o leve explicados pelo contexto), Sílabas e guturais |
| **2. Formação de palavras** | Vocabulário (100 palavras por tema, 66 com imagem), Artigo, Marcador de objeto direto, Preposições, Conjunções, Gênero e número |
| **3. Gramática bíblica** | Substantivos, Verbos, Raízes, Construções sintáticas |
| **4. Leitura e interpretação** | Leitura com camadas (`/leitura/<id>`), Análise palavra por palavra, Mais passagens |

- **Trilha** (`/`) e uma página por módulo (`/modulos/<id>`), com lições, fluxogramas como mapas mentais que se abrem conforme você decide (com exemplos de palavras reais no dagesh), baralhos, quizzes e fontes.
- **Flash cards** (`/flashcards`): cartões que viram, repetição espaçada Leitner de 5 caixas, fila do dia e "estudar tudo". Teclado: clique, Espaço ou Enter viram o cartão; as teclas 1 a 4 avaliam.
- **Quiz** (`/quiz`): múltipla escolha, verdadeiro ou falso, dividir em sílabas e contar vogais, com feedback imediato. O que você erra vira cartões em **Meus erros**.
- **Progresso** (`/progresso`): cartões estudados e aprendidos, notas dos quizzes, sequência de dias, pontos para reforçar e o botão **Zerar meu progresso**.
- **Glossário** (`/glossario`) com busca.
- **Áudio da pronúncia** (botão de alto-falante): letras, os dois sons das seis begadkefat, os sinais das vogais, as 100 palavras do vocabulário, os verbos e substantivos de Gênesis e a leitura lenta de cada passagem. Os arquivos só são baixados ao tocar.
- Tema claro e escuro, textos curtos em fonte manuscrita (Kalam) e o hebraico sempre em Cardo.

## Conteúdo e fontes

O hebraico nunca é digitado de memória: vem da especificação (`docs/spec/aleflab-spec.md`) ou de fontes públicas com licença conferida, registradas em `docs/sources.md` (Open Scriptures Hebrew Bible, HebrewLexicon, a gramática de Gesenius, o Unicode e o Twemoji para as imagens). Scripts em `scripts/content/` geram os dados a partir delas. O conteúdo dos níveis 1 a 4 foi revisado por uma pessoa (D-071); conteúdo novo entra como rascunho, com aviso no site, até ser revisado. O que ainda não é coberto está em `docs/content-todo.md`.

## Como rodar

Precisa do Node da `.nvmrc` e do npm.

```bash
nvm use
npm install
npm run dev            # http://localhost:3000
```

| Comando | O que faz |
|---|---|
| `npm run lint` | ESLint, com as fronteiras MVVM e a proibição de ciclos |
| `npm run typecheck` | `next typegen` e `tsc --noEmit` |
| `npm test` | Vitest (execução única) |
| `npm run build` | Gera o site estático em `out/` |
| `npm run format` | Prettier (não toca em `docs/`, `*.md` nem em `src/content/`) |

## Como publicar

O `npm run build` gera `out/`, que é só uma pasta de arquivos. Cada rota é uma pasta com `index.html` (`trailingSlash`), o formato que toda hospedagem entende. O passo a passo para Netlify (recomendado), GitHub Pages, AWS, Google Cloud e Docker/Kubernetes, conferido na documentação oficial, está em **`docs/deploy.md`**.

Para servir em um subcaminho (por exemplo, GitHub Pages em `usuario.github.io/aleflab`), faça o build com `NEXT_PUBLIC_BASE_PATH=/aleflab npm run build`. Não há variáveis obrigatórias.

Hospedagem própria: `docker compose up --build` (Nginx sem privilégios, porta 8080) e os manifestos em `deploy/k8s/`.

## Como o código é organizado

Arquitetura **MVVM** por feature. As fronteiras View → ViewModel → Model são reforçadas pelo ESLint (`eslint/boundaries.mjs`, testado em `eslint/boundaries.test.ts`).

```
src/app/                        rotas finas e layout
src/features/<feature>/         model/ (puro) · viewmodel/ (hooks) · view/ (componentes burros)
src/shared/{ui,components,lib}  shadcn, <Hebrew>, utilitários puros
src/shared/infra/               adaptadores (repositórios em localStorage)
src/content/                    dados estáticos tipados (baralhos, quizzes, lições, passagens)
public/emoji/                   imagens das palavras (Twemoji, CC BY 4.0)
public/audio/                   gravações da pronúncia (tratadas por scripts/audio/process_audio.py)
scripts/content/                geradores de conteúdo a partir das fontes
```

Os dados da pessoa ficam no `localStorage`, com o prefixo `aleflab:` (`progress`, `mistakes`, `activity`). Os ids guardados nesses dados nunca são renomeados (um teste os fixa).

## Onde está cada coisa

| Arquivo | Para quê |
|---|---|
| `AGENTS.md` / `CLAUDE.md` | Regras de trabalho (git, arquitetura, qualidade, conteúdo) |
| `docs/spec/aleflab-spec.md` | Especificação do produto |
| `docs/ROADMAP.md` | Fases e checklists |
| `docs/decisions.md` | Registro de decisões (D-001 em diante) |
| `docs/standards/engineering-standards.md` | Padrões de código e checklist de revisão |
| `docs/sources.md` | Fontes e licenças |
| `docs/content-todo.md` | Estado da revisão do conteúdo e lacunas |
| `docs/deploy.md` | Publicação |

## Stack

Next.js 16 (App Router, exportação estática) · React 19 · TypeScript 6 (estrito) · Tailwind CSS 4 · shadcn/ui · Vitest · ESLint. Versões exatas e justificativas: `docs/decisions.md`.
