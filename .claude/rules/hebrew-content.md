---
paths:
  - "src/content/**"
  - "**/*.mdx"
---

# Regras para conteúdo em hebraico

- Conteúdo da aula: copie palavras e versículos **exatamente** de `docs/spec/aleflab-spec.md` (seção 6), com todos os sinais (vogais, dagesh, shevá, hatefs, mapik, maqef, sof pasuk).
- Conteúdo novo (níveis 1 a 4): só de fontes registradas em `docs/sources.md`, com `source` citada e `status: "rascunho"` até a revisão humana (decisão D-031). **Nunca de memória.**
- **Nunca invente nem "corrija" niqqud, transliteração, significado ou divisão silábica.** Se faltar algo, deixe `// TODO(conteúdo)` e acrescente uma linha em `docs/content-todo.md`.
- Linguagem simples, que uma criança entenda; contexto sempre bíblico, com referência (livro, capítulo, versículo). O texto se explica sozinho: nunca cite "a aula" nem suponha conhecimento prévio.
- Não aplique normalização Unicode (NFC/NFD), não reordene sinais combinantes e não use formatadores que alterem o texto hebraico. Valide com testes contra os exemplos da spec.
- Divisões silábicas são **curadas à mão** nos dados (campo `syllables`); o divisor automático é opcional e nunca sobrescreve os dados curados.
- Cada palavra deve ter `hebrew`, `translit` e, quando houver, `translation` (pt-BR). Categorias de destaque: `patach-furtivo`, `bet-dagesh`, `artigo`, `gutural`, `maqef`.
- Destaques visuais nunca dependem só de cor.
- Fatos históricos: apenas o que a aula afirma, ou com fonte confiável citada.
