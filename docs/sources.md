# Fontes do conteúdo (D-031)

Todo conteúdo em hebraico dos níveis 1 a 4, além da aula (spec 6.1 a 6.8), vem **só** das fontes abaixo, com a fonte citada no item (`source`) e `status: "rascunho"` até a revisão humana. Nada é escrito de memória.

## Como registrar uma fonte nova
1. Abrir a página da própria fonte e **ler** a licença (não vale resumo de terceiros).
2. Acrescentar uma linha na tabela com o id, a licença (citação curta) e a atribuição exigida.
3. Anotar o que a fonte cobre e as ressalvas. Fonte sem licença clara **não entra**.

## Fontes verificadas (consultadas em 2026-12-09)
| Id | Fonte | Licença (conforme a página) | Atribuição | Serve para |
|---|---|---|---|---|
| S-001 | **Open Scriptures Hebrew Bible (OSHB)**, https://github.com/openscriptures/morphhb | Lemas e morfologia: **CC BY 4.0**. O texto do Códice de Leningrado (WLC) "permanece em domínio público". | Creditar "Open Scriptures Hebrew Bible Project" | Texto de versículos, lemas e morfologia (partículas, raízes, formas) |
| S-002 | **STEPBible-Data**, https://github.com/STEPBible/STEPBible-Data | **CC BY 4.0** | Creditar "STEP Bible", com link para www.STEPBible.org | Texto etiquetado do Antigo Testamento (TAHOT). **Não usar o léxico breve (TBESH)**: o cabeçalho dele diz que as definições vêm do "Abridged BDB" da Online Bible e que é preciso pedir permissão a ela antes de usá-las em um projeto |
| S-003 | **Open Scriptures HebrewLexicon**, https://github.com/openscriptures/HebrewLexicon | Arquivos: **CC BY 4.0**. O texto de Brown, Driver, Briggs e do dicionário de Strong "permanece em domínio público". | Creditar "Open Scriptures Hebrew Bible Project" | Léxico (BDB e Strong) para significados |
| S-005 | **Unicode Character Database** (nomes dos caracteres hebraicos), https://www.unicode.org/license.txt | **Unicode License V3** (permissiva; exige manter o aviso de direitos "Copyright © 1991-2026 Unicode, Inc." junto da documentação) | Manter o aviso de direitos (este arquivo o referencia) | Nomes das letras e dos sinais, e os próprios caracteres (gerados dos pontos de código, nunca digitados) |
| S-004 | **Gesenius' Hebrew Grammar** (ed. Kautzsch, trad. Cowley, 2ª ed. inglesa, 1910), https://en.wikisource.org/wiki/Gesenius%27_Hebrew_Grammar | Domínio público, segundo a página (a obra é de 1910; **confirmar o texto exato da página antes de citar literalmente**). As seções usadas até agora (§5, §6, §8, §12 a §14, §16, §20, §21, §26, §30, §35, §39, §40, §79, §80, §87, §89, §101, §102, §104, §111, §117, §119, §126, §128, §142) estão completas na Wikisource. | Citar obra, edição e seção | Conferir regras gramaticais. É texto acadêmico: serve para **verificar a exatidão**, não para o tom (o texto do site é reescrito em linguagem simples) |

## Fontes tipográficas (não são conteúdo)
| Fonte | Licença | Uso |
|---|---|---|
| **Kalam** (Indian Type Foundry), via Google Fonts | SIL Open Font License 1.1 (`google/fonts`, `ofl/kalam`) | Texto curto em português dos cartões e dos quizzes (D-068) |
| **Cardo** | SIL Open Font License 1.1 | Hebraico (D-014) |

## Áudio da pronúncia
| Conteúdo | Origem | Licença |
|---|---|---|
| 22 consoantes, 12 sons das begadkefat, 12 sinais de vogais, 17 formas verbais, 14 substantivos e 3 leituras de Gênesis e as 100 palavras do vocabulário (`public/audio/`) | **Gravados por uma pessoa**, familiar do responsável pelo projeto e professor de idiomas (voz humana, não gerada por IA), e tratados por `scripts/audio/process_audio.py`. Os originais ficam fora do repositório | **Autorizado por escrito** pelo autor das gravações para o uso e a publicação no AlefLab (informado pelo responsável pelo projeto em 10/12/2026; o documento assinado fica com o responsável, fora do repositório). Não foi definida uma licença aberta nem um crédito no site: o uso é o autorizado ao projeto, e ninguém mais tem licença para reutilizar os áudios por causa do repositório |

## Ressalvas
- **Significados em inglês → pt-BR:** léxicos como S-003 trazem glosas em inglês. A tradução para o português é nossa, portanto **rascunho**, e a glosa original é citada no item.
- **Dados gerados por IA:** o README do S-002 informa que seus conjuntos de nomes próprios e de conceitos foram criados com IA. **Não usar esses conjuntos** sem verificar cada item em outra fonte.
- **Gênesis 1:14-15:** o texto da spec (6.4) pode ser conferido contra o WLC do S-001 (pendência já listada em `content-todo.md`).
- **Domínio público não dispensa citar:** mesmo assim, o item guarda a fonte.

## Fontes ainda não verificadas (não usar até concluir)
- **Wikibooks, "Biblical Hebrew":** a URL consultada retornou 404 (não foi possível ler a licença nem o conteúdo). Procurar o endereço correto antes de considerar.
- Qualquer outra gramática, curso ou site: só entra depois do passo 1 acima.

## Seções do Gesenius já lidas e onde foram usadas
- **§5** (letras, nomes, sons, formas finais, valores): módulo Alfabeto.
- **§6** (guturais, sibilantes, ש e שׂ): módulo Tipos de consoantes.
- **§8, §10** (sinais das vogais, meias-vogais): módulo Vogais.
- **§12, §13, §14, §16** (dagesh forte e leve, mapik, maqef): módulo Marcadores.
- **§20, §21** (quando o dagesh é forte e quando é leve; as seis letras suaves depois de vogal): regras e exemplos de dagesh do módulo Marcadores (`src/features/hebrew/model/dagesh.ts`). As palavras de exemplo vêm de Gênesis (S-001) e de §13 b (`scripts/content/build_gesenius_dagesh.py`).
- **§26** ("uma sílaba normalmente começa com uma consoante"): lição de Vogais.
- Ainda não usadas, já baixadas para os próximos níveis: §30, §35, §39, §40, §79, §80, §87, §89, §101, §102, §104, §111, §117, §119, §126, §128, §142.

## Onde cada fonte foi usada
- **S-001 (OSHB):** frequência das palavras na Bíblia Hebraica toda (vocabulário) e o texto, as partes e a morfologia de Gênesis 1:1-5, 1:14-15 e 1:26-27.
- **S-003 (HebrewLexicon):** o hebraico da forma do dicionário, a glosa em inglês e o significado completo de cada palavra e partícula.
- **S-004 (Gesenius):** os prefixos (§35, §101, §102, §104), o marcador de objeto direto (§117), gênero e número (§80, §87).
- **S-002 (STEPBible):** não usado (ver as ressalvas).

## Como os dados foram obtidos
Os arquivos das fontes são baixados para uma pasta temporária (nunca entram no repositório) e lidos por scripts; o resultado, com a fonte citada, é o que fica em `src/content/`. Quando a Wikisource limita as requisições (erro 429), espera-se e tenta-se de novo.

## Aviso de direitos do Unicode
Os dados do Unicode usados aqui (nomes de caracteres) estão sob a Unicode License V3, "Copyright © 1991-2026 Unicode, Inc.". Texto completo: https://www.unicode.org/license.txt.

