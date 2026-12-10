"""Builds src/content/level2/vocabulary.ts.

Hebrew (the dictionary form), the English gloss and the frequency come from the sources:
  - OSHB (S-001): how many times each word occurs in the whole Hebrew Bible
  - Open Scriptures HebrewLexicon (S-003): Strong's and BDB entries
The Portuguese meanings below are DRAFTS written from the full meaning and usage text of each
lexicon entry. They need human review (docs/content-todo.md).

Run (from the repository root): python3 -I scripts/content/build_vocabulary.py <cache-dir>
where <cache-dir> holds oshb/*.xml and lexicon/HebrewStrong.xml (see scripts/content/README.md).
"""
import glob
import json
import re
import sys
import xml.etree.ElementTree as ET
from collections import Counter

sys.path.insert(0, "scripts/content")
from translit import transliterate  # noqa: E402

OSIS = "{http://www.bibletechnologies.net/2003/OSIS/namespace}"
LEX = "{http://openscriptures.github.com/morphhb/namespace}"
CANTILLATION = re.compile(r"[֑-֯]")

# (Strong number, Portuguese meaning), grouped by theme. Verbs are in the dictionary form.
THEMES = [
    ("Deus e pessoas", [
        (430, "Deus"), (120, "homem; ser humano"), (376, "homem"), (802, "mulher"), (1121, "filho"),
        (1323, "filha"), (1, "pai"), (251, "irmão"), (5971, "povo"), (1471, "nação"), (4428, "rei"),
        (5030, "profeta"), (3548, "sacerdote"), (5650, "servo"), (113, "senhor")]),
    ("Criação e natureza", [
        (8064, "céus"), (776, "terra"), (3117, "dia"), (3915, "noite"), (4325, "água"),
        (7307, "espírito; vento"), (784, "fogo"), (3220, "mar"), (2022, "monte"), (7704, "campo"),
        (6086, "árvore; madeira"), (68, "pedra"), (8141, "ano"), (2320, "mês; lua nova"), (6256, "tempo")]),
    ("O corpo", [
        (3027, "mão"), (5869, "olho"), (6310, "boca"), (7272, "pé"), (3820, "coração"), (7218, "cabeça"),
        (6440, "rosto"), (1818, "sangue"), (1320, "carne; corpo"), (5315, "vida; ser vivo"), (6963, "voz; som")]),
    ("Casa e lugares", [
        (1004, "casa"), (5892, "cidade"), (1870, "caminho"), (4725, "lugar"), (168, "tenda"), (4196, "altar"),
        (8179, "portão"), (4057, "deserto"), (3899, "pão; comida"), (3701, "prata; dinheiro"), (2091, "ouro"),
        (6629, "rebanho")]),
    ("Palavras e ideias", [
        (1697, "palavra; coisa"), (1285, "aliança"), (4941, "julgamento; justiça"), (2617, "bondade; amor fiel"),
        (7965, "paz"), (6944, "santidade; coisa sagrada"), (2896, "bom"), (1419, "grande"), (7451, "mau"),
        (3605, "todo; tudo"), (259, "um")]),
    ("Ações (verbos)", [
        (559, "dizer"), (1961, "ser; existir; acontecer"), (6213, "fazer"), (935, "vir; entrar"), (5414, "dar"),
        (7200, "ver"), (8085, "ouvir"), (1696, "falar"), (3427, "sentar; morar"), (3318, "sair"), (7725, "voltar"),
        (1980, "andar"), (3947, "pegar; tomar"), (3045, "saber; conhecer"), (5927, "subir"), (7971, "enviar"),
        (4191, "morrer"), (398, "comer"), (7121, "chamar"), (5375, "levantar; carregar"), (6965, "levantar-se"),
        (7760, "pôr; colocar"), (5975, "ficar de pé"), (3205, "gerar; dar à luz"), (8104, "guardar; cuidar"),
        (4672, "achar; encontrar"), (5307, "cair"), (3381, "descer"), (1129, "construir"), (4427, "reinar"),
        (1288, "abençoar"), (3372, "temer"), (6030, "responder"), (2142, "lembrar"), (2421, "viver"),
        (5647, "servir; trabalhar")]),
]


# Small words: (Strong number, kind, Portuguese meaning). DRAFT meanings written from the lexicon entries.
PARTICLES = [
    (853, "objeto-direto", "marca o objeto direto; não se traduz"),
    (5921, "preposicao", "sobre; acima de"), (413, "preposicao", "para; em direção a"),
    (5704, "preposicao", "até"), (5973, "preposicao", "com"), (4480, "preposicao", "de; desde"),
    (8478, "preposicao", "debaixo de; no lugar de"), (996, "preposicao", "entre"), (310, "preposicao", "depois de"),
    (3588, "conjuncao", "que; porque; quando"), (518, "conjuncao", "se"),
    (834, "conjuncao", "que; o qual (liga uma frase a outra)"), (6435, "conjuncao", "para que não"),
    (1571, "conjuncao", "também"), (176, "conjuncao", "ou"),
]


def frequencies(cache):
    counts = Counter()
    for path in glob.glob(f"{cache}/oshb/*.xml"):
        if path.endswith("VerseMap.xml"):
            continue
        for word in ET.parse(path).getroot().iter(OSIS + "w"):
            match = re.match(r"(\d+)", (word.get("lemma") or "").split("/")[-1])
            if match:
                counts[int(match.group(1))] += 1
    return counts


def entries(cache):
    found = {}
    for entry in ET.parse(f"{cache}/lexicon/HebrewStrong.xml").getroot().iter(LEX + "entry"):
        word = entry.find(LEX + "w")
        meaning = entry.find(LEX + "meaning")
        gloss = meaning.find(LEX + "def") if meaning is not None else None
        found[int(entry.get("id")[1:])] = {
            "hebrew": CANTILLATION.sub("", word.text),
            "pos": word.get("pos") or "",
            "gloss": gloss.text if gloss is not None and gloss.text else "",
        }
    return found


def kind_of(pos):
    if pos.startswith("v"):
        return "verbo"
    if pos.startswith("a"):
        return "adjetivo"
    return "substantivo"


def main(cache):
    counts, lexicon = frequencies(cache), entries(cache)
    words = []
    for theme, items in THEMES:
        for number, meaning in items:
            entry = lexicon[number]
            words.append({
                "id": f"H{number}",
                "hebrew": entry["hebrew"],
                "translit": transliterate(entry["hebrew"]),
                "meaning": meaning,
                "theme": theme,
                "kind": kind_of(entry["pos"]),
                "occurrences": counts[number],
                "glossEn": entry["gloss"],
            })
    assert len(words) == 100 and len({w["id"] for w in words}) == 100
    lines = [
        "import type { VocabularyWord } from \"@/features/hebrew/model/VocabularyWord\";",
        "",
        "// GENERATED by scripts/content/build_vocabulary.py. Do not edit by hand.",
        "// Hebrew, frequency and English gloss: OSHB (S-001) and Open Scriptures HebrewLexicon (S-003).",
        "// Revisado por uma pessoa (D-071): Portuguese meanings and automatic readings were checked by a person (D-071).",
        "export const VOCABULARY_WORDS: readonly VocabularyWord[] = [",
    ]
    for word in words:
        lines.append("  " + json.dumps(word, ensure_ascii=False) + ",")
    lines += ["];", ""]
    with open("src/content/level2/vocabulary.ts", "w", encoding="utf8") as out:
        out.write("\n".join(lines))
    print(len(words), "words written")
    write_particles(counts, lexicon)


def write_particles(counts, lexicon):
    items = []
    for number, kind, meaning in PARTICLES:
        entry = lexicon[number]
        items.append({
            "id": f"H{number}", "hebrew": entry["hebrew"], "translit": transliterate(entry["hebrew"]),
            "meaning": meaning, "kind": kind, "occurrences": counts[number], "glossEn": entry["gloss"],
        })
    lines = [
        'import type { ParticleWord } from "@/features/hebrew/model/ParticleWord";',
        "",
        "// GENERATED by scripts/content/build_vocabulary.py. Do not edit by hand.",
        "// Hebrew, frequency and English gloss: OSHB (S-001) and Open Scriptures HebrewLexicon (S-003).",
        "// Revisado por uma pessoa (D-071): Portuguese meanings and automatic readings were checked by a person (D-071).",
        "export const PARTICLE_WORDS: readonly ParticleWord[] = [",
    ]
    lines += ["  " + json.dumps(item, ensure_ascii=False) + "," for item in items]
    lines += ["];", ""]
    with open("src/content/level2/particles.ts", "w", encoding="utf8") as out:
        out.write("\n".join(lines))
    print(len(items), "particles written")


if __name__ == "__main__":
    main(sys.argv[1])
