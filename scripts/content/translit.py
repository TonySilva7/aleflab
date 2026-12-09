"""Simple transliteration of vocalized biblical Hebrew into the project's convention.

The convention follows the examples of the spec (av, ben, ruach, melech, ha'aretz): bet without
dagesh is v, chet is ch, a final silent he or alef is not written, a patach under a final
chet or ayin is read before the letter (ruach). Doubling by dagesh forte is not written.
It is a draft aid: translit_selftest.py checks it against every word of the spec that has a
reading, and every generated reading is flagged as a draft for human review.
"""
import re

CANTILLATION = re.compile(r"[֑-ֽֿ֯׀׃-׆]")
CLUSTER = re.compile(r"[א-ת][ְ-ׇּׁׂ]*")

DAGESH, SHIN_DOT, SIN_DOT, SHEVA = "ּ", "ׁ", "ׂ", "ְ"
HOLAM = "ֹ"
VOWELS = {
    "ֱ": "e", "ֲ": "a", "ֳ": "o", "ִ": "i", "ֵ": "e", "ֶ": "e",
    "ַ": "a", "ָ": "a", HOLAM: "o", "ֺ": "o", "ֻ": "u", "ׇ": "o",
}
LONG_VOWELS = {"ָ", "ֵ", HOLAM, "ֺ"}
GUTTURALS_FINAL = "חעה"  # chet, ayin, he (furtive patach)
SIMPLE = {
    "ג": "g", "ד": "d", "ה": "h", "ז": "z", "ח": "ch", "ט": "t",
    "י": "y", "ל": "l", "מ": "m", "ם": "m", "נ": "n", "ן": "n",
    "ס": "s", "צ": "tz", "ץ": "tz", "ק": "k", "ר": "r", "ת": "t",
}


class Cluster:
    def __init__(self, text):
        self.letter = text[0]
        marks = set(text[1:])
        self.dagesh = DAGESH in marks
        self.shin_dot, self.sin_dot = SHIN_DOT in marks, SIN_DOT in marks
        self.sheva = SHEVA in marks
        self.vowel = next((m for m in text[1:] if m in VOWELS), None)

    @property
    def has_vowel(self):
        return self.vowel is not None or self.sheva


def consonant(c, is_last):
    """The sound of the letter, or '' when it is silent."""
    letter = c.letter
    if letter == "ב":
        return "b" if c.dagesh else "v"
    if letter == "כ" or letter == "ך":
        return "k" if c.dagesh else "ch"
    if letter == "פ" or letter == "ף":
        return "p" if c.dagesh else "f"
    if letter == "ש":
        return "s" if c.sin_dot else "sh"
    if letter == "ו":
        return "v"
    return SIMPLE.get(letter, "")


def is_mater_vav(prev, c):
    """A vav that only writes a vowel for the letter before it (holam male or shureq)."""
    if c.letter != "ו" or prev is None or prev.has_vowel:
        return None
    if c.vowel in (HOLAM, "ֺ"):
        return "o"
    if c.dagesh and c.vowel is None and not c.sheva:
        return "u"
    return None


def is_mater_yod(prev, c):
    return c.letter == "י" and prev is not None and prev.vowel in ("ִ", "ֵ", "ֶ") and not c.has_vowel


def is_initial_shureq(c):
    """A word-initial vav with a dagesh and no vowel is the conjunction "e" read u."""
    return c.letter == "ו" and c.dagesh and c.vowel is None and not c.sheva


def sheva_is_vocal(index, clusters):
    c = clusters[index]
    if index == 0:
        return True
    prev = clusters[index - 1]
    if index == 1 and is_initial_shureq(prev):
        return True  # "u" + shevá: the conjunction "e" (u-le...)
    if index == len(clusters) - 1:
        return False
    forte = c.dagesh and (c.letter not in "בגדכפת" or prev.vowel is not None)
    if forte:
        return True  # dagesh forte: doubled letter, the sheva is vocal
    if prev.sheva and not sheva_is_vocal(index - 1, clusters):
        return True  # second of two shevas
    return prev.vowel in LONG_VOWELS


def clean(word):
    return CANTILLATION.sub("", word)


def transliterate(word):
    parts = clean(word).split("־")
    return "-".join("".join(cluster_readings(p)) for p in parts if p)


def transliterate_parts(parts):
    """The reading of a word written in parts (prefix + word), split along the parts.

    The reading is computed for the whole word, so the parts always add up to it.
    """
    pieces = [clean(p) for p in parts]
    readings = cluster_readings("".join(pieces))
    sizes = [len(CLUSTER.findall(p)) for p in pieces]
    result, start = [], 0
    for size in sizes:
        result.append("".join(readings[start:start + size]))
        start += size
    return result


def cluster_readings(word):
    """One reading per letter cluster ("" for a letter that is silent)."""
    clusters = [Cluster(m) for m in CLUSTER.findall(word)]
    out = []
    for i, c in enumerate(clusters):
        out.append(reading_of(i, clusters))
    return out


def reading_of(i, clusters):
    c = clusters[i]
    prev = clusters[i - 1] if i else None
    last = i == len(clusters) - 1
    if i == 0 and is_initial_shureq(c):
        return "u"
    mater = is_mater_vav(prev, c)
    if mater:
        return mater
    if is_mater_yod(prev, c):
        return ""
    sound = consonant(c, last)
    letter = c.letter
    if letter in "אע":  # alef, ayin
        before = prev is not None and (prev.vowel is not None)
        following = clusters[i + 1] if not last else None
        # The letter is heard only between vowels: with a vowel of its own, or when the next
        # letter is a vav that writes the vowel (sha'ul). Otherwise it is silent (rosh, tzon).
        sounded = c.vowel is not None or c.sheva or (following is not None and is_mater_vav(c, following) is not None)
        sound = "'" if (0 < i < len(clusters) - 1 and before and sounded) else ""
    if letter == "ה" and last and not c.dagesh and prev is not None and prev.has_vowel:
        sound = ""  # silent final he
    furtive = last and letter in GUTTURALS_FINAL and c.vowel == "ַ" and (letter != "ה" or c.dagesh)
    vowel = VOWELS.get(c.vowel, "")
    if c.sheva and sheva_is_vocal(i, clusters):
        vowel = "e"
    if c.letter == "י" and c.sheva and prev is not None and prev.vowel in ("ַ", "ָ"):
        sound, vowel = "i", ""  # patach or kamatz + yod: the sound ai (laila)
    return vowel + sound if furtive else sound + vowel
