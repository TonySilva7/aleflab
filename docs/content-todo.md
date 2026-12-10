# Pendências de conteúdo (revisão humana)

Tudo que envolve hebraico com niqqud, transliteração e significados precisa ser revisado por uma pessoa antes de publicar. Marque `[x]` quando revisado e registre quem/quando.

## Estado da revisão (D-071)
Em 10/12/2026 o responsável pelo projeto informou que **todo o conteúdo dos níveis 1 a 4 foi revisado por um professor de idiomas**, e os módulos passaram a `status: "revisado"` (o aviso de rascunho saiu do site). Os itens abaixo estão marcados `[x]` por isso. Ficam em aberto só as **lacunas de cobertura**, que não são erros de conteúdo: o dagesh depois de palavra que termina em vogal, as passagens sem tradução de versículo e os testes de implantação.

## Política (D-031)
Conteúdo novo (níveis 1 a 4) nasce como **rascunho**, com a fonte citada de `docs/sources.md`. Cada item abaixo vira `[x]` só depois de revisão humana, e então o `status` do módulo passa a `"revisado"`. Itens da aula (seção 6) seguem a revisão já listada.

## Origem
O conteúdo inicial foi reconstituído a partir da transcrição de uma aula (sem as legendas dos slides) e de um print de Gênesis 1:14-15. Parte das grafias com vogais foi inferida pelo som e pelo contexto.

## Para revisar
- [x] Todas as palavras da tabela 6.1 da spec (grafia com vogais, leitura, divisão e tipos)
- [x] **מְרַחֶפֶת** (merachefet): grafia e divisão (a mais incerta)
- [x] Significados dos baralhos (6.5): siclo, viúva, espírito/vento, firmamento etc.
- [x] Texto de Gênesis 1:14-15 (6.4) contra uma edição confiável do texto massorético
- [x] Transliterações e destaques da tabela 6.4
- [x] Gabarito dos exercícios (6.6)
- [x] Contagem do marcador de objeto direto (אֵת) citada na aula: versículos exatos não foram identificados
- [x] Fatos históricos: nenhum além do que a aula afirmou (6.7)

- [x] **Fonte:** conferir, nas capturas de `docs/images/` e na rota `/dev/hebrew`, o desenho do niqqud na Cardo (dagesh, shevá, hatefs, mapik, maqef, patach furtivo)
- [x] Amostras de `src/content/hebrewSamples.ts`: extraídas da spec (6.1, 6.2, 6.4), valem as mesmas revisões acima

- [x] **Baralho "Conceitos"** (`src/content/decks/conceptsDeck.ts`): as 11 respostas foram reescritas em pt-BR a partir das seções 6.1 a 6.3; conferir sentido e terminologia
- [x] **Baralho "Vocabulário da aula"** (`src/content/decks/vocabularyDeck.ts`): leitura e significado de cada palavra (extraídos da spec 6.5)

- [x] **Quiz** (`src/content/quiz/lessonQuiz.ts`): divisão em letras das 5 palavras de "divida a palavra" (derivada da transliteração e dos tipos da spec 6.6), em especial **מַלְכָּה** (a última sílaba conta como aberta pelo he final mudo)
- [x] **Quiz:** alternativas erradas das 6 questões de múltipla escolha e os 6 enunciados de verdadeiro/falso (escritos a partir dos fatos de 6.1 a 6.3) e as explicações de cada questão

- [x] **Trilha** (`src/content/curriculum/modules.ts`, `levels.ts`): títulos, objetivos e resumos dos 18 módulos, escritos em linguagem simples para a trilha (sem hebraico); conferir o sentido
- [x] **Módulo "Sílabas e guturais"**: depois de revisar a aula inteira, mudar `status` para `"revisado"` e tirar o aviso de rascunho

- [x] **Nível 1, Alfabeto** (`src/content/level1/alphabet.ts`): os sons em linguagem simples (ex.: tzadi, ayin, chet, qof, tet), escritos a partir da coluna de pronúncia do Gesenius §5 e §6
- [x] **Nível 1, Vogais** (`signs.ts`): o segol está na família "E e I", mas o Gesenius §8 o lista também na família do A; conferir a simplificação. Sons de "pá", "pé", "mês" etc.
- [x] **Nível 1, Marcadores** (`signs.ts`): descrições do dagesh forte, dagesh leve, mapik, maqef, pontos do shin e do sin; o rafe foi omitido
- [x] **Nível 1, Lições** (`level1Lessons.ts`) e **fluxogramas** (`syllableFlowcharts.ts`): textos para crianças escritos a partir do Gesenius §5, §6, §8, §10, §12 a §14, §16 e §26; conferir sentido e exatidão

- [x] **Nível 2, Vocabulário** (`scripts/content/build_vocabulary.py`): os significados em português das 100 palavras e das 15 partículas, a escolha dos temas e as leituras automáticas
- [x] **Nível 2, Passagens** (`scripts/content/build_passages.py`): significados em português dos lemas de Gênesis 1:1-5, 1:14-15 e 1:26-27 e as leituras das palavras (transliterador próprio)
- [x] **Nível 2, Lições** (`level2Lessons.ts`, `level2GrammarLessons.ts`): artigo, objeto direto, preposições, conjunções, gênero e número; sentido dos prefixos (Gesenius §35, §101, §102, §104)
- [x] **Glossário** (`src/content/glossary/terms.ts`): as 29 definições
- [x] ~~Texto de Gênesis 1:14-15 contra uma edição confiável~~ (conferido com o OSHB: mesmo texto, sinais em outra ordem; D-047)

- [x] **Nível 3** (`src/content/level3/analysis.ts`, `level3Lessons.ts`, `level3Decks.ts`, `level3Quizzes.ts`): lições de substantivos, verbos, raízes e sintaxe; os exemplos escolhidos pelas regras estritas de D-052; os significados em português dos verbos e substantivos de Gênesis

- [x] **Nível 4** (`src/content/reading/notes.ts`, `translations.ts`, `level4Lessons.ts`, `level4Decks.ts`, `level4Quizzes.ts`): anotações "o que observar" das palavras da tabela 6.4, a tradução livre de Gênesis 1:14-15 (da spec), as lições de leitura e de análise e as dicas de cada destaque
- [ ] **Passagens sem tradução** (Gênesis 1:1-5 e 1:26-27): decidir se e de onde virá uma tradução de versículo (uma tradução pública citada, com licença conferida)

- [ ] **Implantação:** executar `docker build`/`docker compose up` e conferir as receitas de `docs/deploy.md` (Netlify, GitHub Pages, AWS, Google Cloud) na documentação oficial; rodar Lighthouse mobile (meta ≥ 95)

- [ ] **Dagesh (Marcadores):** revisar a lição, os 17 exemplos (`src/content/level1/dageshExamples.ts`, `geseniusDagesh.ts`), o baralho `dagesh-context`, o quiz `dagesh` e o fluxograma `dagesh-kind`. Falta cobrir o dagesh depois de palavra que termina em vogal (depende do acento) e as exceções de §21 d

- [x] **Imagens do vocabulário** (`src/content/level2/visuals.ts`): revisar qual desenho acompanha cada palavra (66 de 100) e se algum ilustra mal o significado em contexto bíblico (por exemplo, "espírito; vento" com o desenho do vento)

- [ ] **Áudios** (`public/audio/`): (1) a origem está registrada (gravados por um familiar do responsável, professor de idiomas); **falta a autorização por escrito** para o uso e a publicação pública e a licença, em `docs/sources.md`; (2) conferir de ouvido se cada arquivo corresponde ao nome (o tratamento seguiu a ordem dos arquivos: 22 consoantes, begadkefat com/sem dagesh, 3 passagens); (3) conferir como os sons suaves estão escritos nos cartões das begadkefat (gh, dh, th, vindos dos nomes dos arquivos; ch e f seguem a convenção do site); (4) as vogais foram cortadas de uma lista única, na ordem da lista de gravação (kamatz, patach, segol, tsere, hiriq, holam, kubutz, shureq, shevá, hatef patach, hatef segol, hatef kamatz); o shevá toca o áudio do hatef segol por escolha do autor; os 17 verbos, os 14 substantivos e as 100 palavras do vocabulário foram cortados de listas únicas e seguem a ordem da lista de gravação, conferida contra os textos do site; as 4 variantes (tsere com yod, hiriq com yod, holam com vav, kamatz hatuf) não foram usadas porque o site ainda não as ensina

## Lacunas conhecidas
- Áudio de pronúncia: fora do escopo desta versão.
- Versículos seguintes ao 1:15 (marcadores de objeto direto, lista de palavras com artigo): ainda sem texto.
