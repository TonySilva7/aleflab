# Scripts de conteúdo

Estes scripts (Python 3, só biblioteca padrão) geram os dados de `src/content/` a partir das fontes
públicas registradas em `docs/sources.md`. Os arquivos das fontes **não** entram no repositório:
baixe-os para uma pasta de cache (por exemplo `/tmp/aleflab-cache`) com esta estrutura:

```
<cache>/oshb/*.xml                    # https://github.com/openscriptures/morphhb (pasta wlc/), S-001
<cache>/lexicon/HebrewStrong.xml      # https://github.com/openscriptures/HebrewLexicon, S-003
```

Depois, na raiz do repositório:

```bash
python3 -I scripts/content/translit_selftest.py          # confere a transliteração com a spec
python3 -I scripts/content/build_vocabulary.py <cache>   # gera src/content/level2/vocabulary.ts
python3 -I scripts/content/build_passages.py <cache>     # gera src/content/passages/genesis1.ts
```

Os significados em português dentro dos scripts são **rascunhos** (revisão humana em `docs/content-todo.md`).
