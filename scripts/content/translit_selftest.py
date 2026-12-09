"""Checks the transliteration against every word of the spec that has a reading.

Run: python3 -I scripts/content/translit_selftest.py   (from the repository root)
"""
import re
import sys

sys.path.insert(0, "scripts/content")
from translit import transliterate  # noqa: E402

spec = open("docs/spec/aleflab-spec.md", encoding="utf8").read()
HEBREW = r"[֐-׿]+"

cases = []
# 6.1 table: | Hebrew | reading | ...
for line in spec.split("Exemplos curados", 1)[1].split("### 6.2", 1)[0].splitlines():
    cells = [c.strip() for c in line.strip().strip("|").split("|")]
    if line.startswith("|") and len(cells) > 1 and re.fullmatch(HEBREW, cells[0]):
        cases.append((cells[0], cells[1]))
# 6.5 vocabulary: Hebrew (reading, meaning)
section = spec.split("### 6.5", 1)[1].split('**Baralho "Conceitos"**', 1)[0]
cases += [(h, t) for h, t, _ in re.findall(r"(" + HEBREW + r") \(([^,()]+), ([^()]+)\)", section)]

# 6.4 table: | Hebrew words separated by " · " or " / " | category | reading words separated by " · " |
section64 = spec.split("Destaques (palavra", 1)[1].split("Comentários da aula", 1)[0]
for line in section64.splitlines():
    cells = [c.strip() for c in line.strip().strip("|").split("|")]
    if not line.startswith("|") or len(cells) < 3 or "־" in cells[0]:
        continue
    words = re.findall(HEBREW, cells[0].split("(")[0])
    readings = [r.replace("(ch)", "").replace("·", "").replace(" ", "") for r in cells[2].split(" · ")]
    readings = [re.sub(r"\(.*?\)", "", r) for r in readings]
    if len(words) == len(readings):
        cases += list(zip(words, readings))

# The spec is not consistent about the apostrophe (sha'ul, ha'aretz, ha·a·retz) or ts/tz.
normalize = lambda s: s.lower().replace("ts", "tz").replace("'", "")
failures = [(h, expected, transliterate(h)) for h, expected in cases if normalize(transliterate(h)) != normalize(expected)]
print(f"{len(cases) - len(failures)} of {len(cases)} spec words match")
for hebrew, expected, got in failures:
    print(f"  expected {expected!r}, got {got!r}")
sys.exit(1 if failures else 0)
