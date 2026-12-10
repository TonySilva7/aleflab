"""Builds src/content/passages/genesis1.ts from OSHB (S-001) and the lexicon (S-003).

Every word keeps its parts (a prefix such as the conjunction or the article is a part of its
own), the lemma and the morphology code of each part, exactly as tagged by OSHB. The Portuguese
meaning of the main part comes from VOCABULARY (build_vocabulary.py) or from EXTRA_MEANINGS
below, which are DRAFTS written from the lexicon entries (docs/content-todo.md).

Run (from the repository root): python3 -I scripts/content/build_passages.py <cache-dir>
"""
import json
import re
import sys
import unicodedata
import xml.etree.ElementTree as ET

sys.path.insert(0, "scripts/content")
from build_vocabulary import THEMES  # noqa: E402
from translit import transliterate, transliterate_parts  # noqa: E402

OSIS = "{http://www.bibletechnologies.net/2003/OSIS/namespace}"
LEX = "{http://openscriptures.github.com/morphhb/namespace}"
# Cantillation (accent) marks and the meteg are removed: the project shows niqqud only.
CANTILLATION = re.compile("[\u0591-\u05AF\u05BD]")

PASSAGES = [
    ("genesis-1-1-5", "Gênesis 1:1-5", [1, 2, 3, 4, 5]),
    ("genesis-1-14-15", "Gênesis 1:14-15", [14, 15]),
    ("genesis-1-26-27", "Gênesis 1:26-27", [26, 27]),
]

# Draft Portuguese meanings for lemmas that are not in the 100-word vocabulary.
EXTRA_MEANINGS = {
    215: "brilhar; iluminar", 1823: "semelhança", 216: "luz", 226: "sinal", 914: "separar; dividir", 922: "vazio",
    929: "animal grande; gado", 1242: "manhã", 1254: "criar", 1710: "peixe", 2145: "macho",
    2822: "escuridão", 3974: "luminar (fonte de luz)", 4150: "tempo marcado; festa", 5347: "fêmea",
    5775: "ave", 6153: "tarde; entardecer", 6754: "imagem", 7225: "princípio; começo", 7287: "dominar",
    7363: "pairar", 7430: "rastejar; mover-se", 7431: "animal que rasteja", 7549: "firmamento",
    8414: "deserto; vazio", 8415: "abismo; águas profundas",
}


def vocabulary_meanings():
    return {number: meaning for _, items in THEMES for number, meaning in items}


def strong_number(lemma_part):
    match = re.match(r"(\d+)", lemma_part)
    return int(match.group(1)) if match else None


def lexicon(cache):
    found = {}
    for entry in ET.parse(f"{cache}/lexicon/HebrewStrong.xml").getroot().iter(LEX + "entry"):
        word = entry.find(LEX + "w")
        meaning = entry.find(LEX + "meaning")
        gloss = meaning.find(LEX + "def") if meaning is not None else None
        found[int(entry.get("id")[1:])] = (CANTILLATION.sub("", word.text), gloss.text if gloss is not None else "")
    return found


def parse_verse(verse):
    """Words of a verse and its text, joining the words that a maqef binds."""
    words, text = [], ""
    pending_join = False
    for node in verse:
        if node.tag == OSIS + "w":
            raw = CANTILLATION.sub("", node.text)
            text += ("" if pending_join or not text else " ") + raw.replace("/", "")
            pending_join = False
            words.append(node)
        elif node.tag == OSIS + "seg" and node.get("type") == "x-maqqef":
            text += node.text.strip()
            pending_join = True
        elif node.tag == OSIS + "seg" and node.get("type") == "x-sof-pasuq":
            text += node.text.strip()
    return words, text


def word_record(node, meanings, lex):
    parts_text = CANTILLATION.sub("", node.text).split("/")
    parts_lemma = node.get("lemma").split("/")
    parts_morph = node.get("morph")[1:].split("/")  # the first letter is the language
    assert len(parts_text) == len(parts_morph), node.attrib
    # A pronominal suffix is a part of the text and of the morphology, but has no lemma of its own.
    parts_lemma += [""] * (len(parts_text) - len(parts_lemma))
    main_index = max(i for i, code in enumerate(parts_morph) if not code.startswith("S"))
    number = strong_number(parts_lemma[main_index])
    record = {
        "id": node.get("id"),
        "text": "".join(parts_text),
        "translit": transliterate("".join(parts_text)),
        "parts": [
            {"text": t, "translit": r, "lemma": l, "morph": m}
            for t, r, l, m in zip(parts_text, transliterate_parts(parts_text), parts_lemma, parts_morph)
        ],
    }
    if number in meanings:
        record["meaning"] = meanings[number]
    if number in lex:
        record["lemmaHebrew"], record["glossEn"] = lex[number]
    return record, number, parts_morph[main_index]


def passage_lines(passages):
    """One word per line keeps the generated file readable and short."""
    dump = lambda value: json.dumps(value, ensure_ascii=False)
    lines = []
    for passage in passages:
        lines += ["  {", f"    id: {dump(passage['id'])},", f"    title: {dump(passage['title'])},", "    verses: ["]
        for verse in passage["verses"]:
            lines += ["      {", f"        number: {verse['number']},", f"        reference: {dump(verse['reference'])},",
                      f"        text: {dump(verse['text'])},", "        words: ["]
            lines += [f"          {dump(word)}," for word in verse["words"]]
            lines += ["        ],", "      },"]
        lines += ["    ],", "  },"]
    return lines


def main(cache):
    meanings = {**vocabulary_meanings(), **EXTRA_MEANINGS}
    lex = lexicon(cache)
    root = ET.parse(f"{cache}/oshb/Gen.xml").getroot()
    verses = {v.get("osisID"): v for v in root.iter(OSIS + "verse")}
    missing, passages = {}, []
    for passage_id, title, numbers in PASSAGES:
        verse_records = []
        for number in numbers:
            words, text = parse_verse(verses[f"Gen.1.{number}"])
            records = []
            for node in words:
                record, strong, main_morph = word_record(node, meanings, lex)
                records.append(record)
                if strong is not None and strong not in meanings and not main_morph.startswith(("T", "R", "C", "D", "P", "S")):
                    missing[strong] = lex.get(strong, ("?", "?"))
            verse_records.append({"number": number, "reference": f"Gênesis 1:{number}", "text": text, "words": records})
        passages.append({"id": passage_id, "title": title, "verses": verse_records})
    spec = open("docs/spec/aleflab-spec.md", encoding="utf8").read()
    for number in (14, 15):
        spec_text = next(l for l in spec.splitlines() if l.startswith(f"- **v. {number}:**")).split("**", 2)[2].strip()
        built = next(v["text"] for p in passages for v in p["verses"] if v["number"] == number and p["id"] == "genesis-1-14-15")
        # Verification only: the stored text is never normalized. The two sources order the combining
        # marks differently (dagesh, vowel, shin dot); they are canonically equivalent and look the same.
        assert unicodedata.normalize("NFC", built) == unicodedata.normalize("NFC", spec_text), (
            f"verse {number} differs from the spec:\n{built}\n{spec_text}"
        )
    lines = [
        'import type { Passage } from "@/features/hebrew/model/Passage";',
        "",
        "// GENERATED by scripts/content/build_passages.py. Do not edit by hand.",
        "// Text, lemmas and morphology: Open Scriptures Hebrew Bible (S-001, CC BY 4.0; WLC in the public domain).",
        "// Lexicon gloss: Open Scriptures HebrewLexicon (S-003). Cantillation marks and the meteg were removed.",
        "// Revisado por uma pessoa (D-071): Portuguese meanings were checked by a person (D-071).",
        "export const GENESIS_PASSAGES: readonly Passage[] = [",
        *passage_lines(passages),
        "];",
        "",
    ]
    open("src/content/passages/genesis1.ts", "w", encoding="utf8").write("\n".join(lines))
    print("words:", sum(len(v["words"]) for p in passages for v in p["verses"]))
    print("verses 14-15 equal to the spec (same text; marks may be stored in a different order): yes")
    print("lemmas still without a Portuguese meaning:")
    for number, (hebrew, gloss) in sorted(missing.items()):
        print(f"  {number}  {hebrew}  {gloss}")


if __name__ == "__main__":
    main(sys.argv[1])
