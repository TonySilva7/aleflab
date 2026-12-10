"""Prepares the pronunciation audio for the site (decision D-075).

Reads the original recordings (kept outside the repository) and writes small, even files into
public/audio/. For each file it:
  1. removes the silence at the start, keeping 15 ms;
  2. measures the loudness and brings every clip to the same level (-20 LUFS), with a limiter so that
     nothing clips;
  3. fades the very start and end, so that there are no clicks;
  4. encodes mono MP3 at 24 kHz and 48 kbps (enough for speech; the energy of the high consonants
     stays within 0.1 dB of the originals) and drops all metadata.

Needs ffmpeg and ffprobe. Usage:
    python3 -I scripts/audio/process_audio.py <originals> <output> [--vowels <folder>] [--verbs <folder>] [--nouns <folder>]
Example:
    python3 -I scripts/audio/process_audio.py ~/Downloads/audios-hebraico public/audio \\
        --vowels ~/Downloads/hebraico-vogais-todas-v4 --verbs ~/Downloads/hebraico-verbos-genesis-v3 \\
        --nouns ~/Downloads/hebraico-substantivos-genesis-v1
"""
import os
import argparse
import re
import subprocess
import sys
import tempfile
import unicodedata

TARGET_LUFS = -20.0
SAMPLE_RATE = "24000"
BITRATE = "48k"
KEPT_SILENCE = "0.015"
FADE_IN = 0.004
FADE_OUT = 0.025
LIMIT = "0.84"  # about -1.5 dBFS

# The ids are the ones of src/content/level1/alphabet.ts.
LETTER_IDS = [
    "alef", "bet", "gimel", "dalet", "he", "vav", "zayin", "chet", "tet", "yod", "kaf", "lamed",
    "mem", "nun", "samech", "ayin", "pe", "tzadi", "qof", "resh", "shin", "tav",
]
# The recording of a letter that is not the one in the consonants folder (confirmed by the author):
# the "tav" of the consonants folder was wrong; the right one is the tav with the dagesh.
LETTER_SOURCES = {"tav": ("hebraico-begadkefat-v5", "11-tav-com-daguesh-he.mp3")}
BEGADKEFAT = ["bet", "gimel", "dalet", "kaf", "pe", "tav"]
# The vowel recordings by their number: (id of the sign on the site, words that its file name must
# have). The folder also has four variants that the site does not teach yet (tsere with yod, hiriq
# with yod, holam with vav and kamatz hatuf, numbers 04, 09, 11 and 13); they are left out on purpose.
VOWELS = {
    "01": ("kamatz", "qamets-longa"),
    "02": ("patach", "patah-breve"),
    "03": ("hatef-patach", "hatef-patah"),
    "05": ("tsere", "tsere-longa"),
    "06": ("segol", "segol-breve"),
    "07": ("hatef-segol", "hatef-segol"),
    "08": ("sheva", "sheva"),
    "10": ("hiriq", "hireq-breve"),
    "12": ("holam", "holem-longa"),
    "14": ("hatef-kamatz", "hatef-qamets"),
    "15": ("shureq", "shureq"),
    "16": ("kubutz", "qubuts"),
}
PASSAGES = {
    "Gênesis 1_1-5": "genesis-1-1-5",
    "Gênesis 1_14-15": "genesis-1-14-15",
    "Gênesis 1_26-27": "genesis-1-26-27",
}


def run(*args):
    return subprocess.run(args, capture_output=True, text=True, check=True)


def duration(path):
    return float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", path).stdout)


def trim_start(source, target):
    run("ffmpeg", "-y", "-v", "error", "-i", source, "-ac", "1", "-ar", SAMPLE_RATE,
        "-af", f"silenceremove=start_periods=1:start_threshold=-45dB:start_silence={KEPT_SILENCE}", target)


def loudness(path):
    # The loudness meter needs at least 0.4 s of sound, and some clips are shorter. Silence is
    # added after the clip, only to measure: the meter ignores silence, so the result is the
    # loudness of the clip itself.
    report = subprocess.run(["ffmpeg", "-nostats", "-i", path, "-af", "apad=pad_dur=0.8,ebur128", "-f", "null", "-"],
                            capture_output=True, text=True).stderr
    value = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", report)[-1])
    assert value > -60, f"{path} measured as silent ({value} LUFS)"
    return value


def finish(trimmed, target):
    gain = TARGET_LUFS - loudness(trimmed)
    seconds = duration(trimmed)
    chain = (f"volume={gain:.2f}dB,alimiter=limit={LIMIT}:level=disabled,"
             f"afade=t=in:d={FADE_IN},afade=t=out:st={max(seconds - FADE_OUT, 0):.3f}:d={FADE_OUT}")
    os.makedirs(os.path.dirname(target), exist_ok=True)
    run("ffmpeg", "-y", "-v", "error", "-i", trimmed, "-af", chain, "-map_metadata", "-1",
        "-ac", "1", "-ar", SAMPLE_RATE, "-c:a", "libmp3lame", "-b:a", BITRATE, target)
    return gain


def jobs(source, out):
    consonants = sorted(f for f in os.listdir(os.path.join(source, "hebraico-consoantes-v3")) if f.endswith(".mp3"))
    assert len(consonants) == 22, f"expected 22 consonant files, found {len(consonants)}"
    for name, letter_id in zip(consonants, LETTER_IDS):
        folder_name, file_name = LETTER_SOURCES.get(letter_id, ("hebraico-consoantes-v3", name))
        yield os.path.join(source, folder_name, file_name), os.path.join(out, "letters", f"{letter_id}.mp3")
    begad = sorted(f for f in os.listdir(os.path.join(source, "hebraico-begadkefat-v5")) if re.match(r"\d\d-.*\.mp3$", f))
    assert len(begad) == 12, f"expected 12 begadkefat files, found {len(begad)}"
    for index, name in enumerate(begad):
        letter_id = BEGADKEFAT[index // 2]
        kind = "dagesh" if index % 2 == 0 else "sem-dagesh"
        assert ("com-daguesh" in name) == (kind == "dagesh"), f"unexpected order at {name}"
        yield os.path.join(source, "hebraico-begadkefat-v5", name), os.path.join(out, "begadkefat", f"{letter_id}-{kind}.mp3")
    # macOS may store accents decomposed, so names are compared in the composed form.
    nfc = lambda text: unicodedata.normalize("NFC", text)
    folder = next(d for d in os.listdir(source) if nfc(d).startswith("Nível 4"))
    for name in sorted(os.listdir(os.path.join(source, folder))):
        for prefix, passage_id in PASSAGES.items():
            if nfc(name).startswith(prefix + " em ") and name.endswith(".mp3"):
                yield os.path.join(source, folder, name), os.path.join(out, "passages", f"{passage_id}.mp3")


def vowel_jobs(vowels, out):
    names = sorted(f for f in os.listdir(vowels) if re.match(r"\d\d-.*\.mp3$", f))
    assert len(names) == 16, f"expected 16 vowel files, found {len(names)}"
    for name in names:
        wanted = VOWELS.get(name[:2])
        if wanted is None:
            continue
        sign_id, token = wanted
        assert token in name, f"{name} does not look like the {sign_id}"
        yield os.path.join(vowels, name), os.path.join(out, "vowels", f"{sign_id}.mp3")


def verb_jobs(verbs, out):
    """The 17 verb forms of Genesis 1. A file "13-leha-ir.mp3" becomes "lehair.mp3", the transliteration
    of the word without the apostrophe, which is how the site finds it."""
    names = sorted(f for f in os.listdir(verbs) if re.match(r"\d\d-.*\.mp3$", f))
    assert len(names) == 17, f"expected 17 verb files, found {len(names)}"
    for name in names:
        slug = re.sub(r"^\d\d-", "", name[:-4]).replace("-", "")
        yield os.path.join(verbs, name), os.path.join(out, "verbs", f"{slug}.mp3")


def noun_jobs(nouns, out):
    """The 14 nouns of Genesis 1:1-2 and 1:4-5, named like the verbs: the transliteration without the apostrophe."""
    names = sorted(f for f in os.listdir(nouns) if re.match(r"\d\d-.*\.mp3$", f))
    assert len(names) == 14, f"expected 14 noun files, found {len(names)}"
    for name in names:
        slug = re.sub(r"^\d\d-", "", name[:-4]).replace("-", "")
        yield os.path.join(nouns, name), os.path.join(out, "nouns", f"{slug}.mp3")


def main(source, out, vowels=None, verbs=None, nouns=None):
    total_in = total_out = 0
    with tempfile.TemporaryDirectory() as tmp:
        all_jobs = list(jobs(source, out)) + (list(vowel_jobs(vowels, out)) if vowels else []) + (list(verb_jobs(verbs, out)) if verbs else []) + (list(noun_jobs(nouns, out)) if nouns else [])
        for source_file, target in all_jobs:
            trimmed = os.path.join(tmp, "trimmed.wav")
            trim_start(source_file, trimmed)
            gain = finish(trimmed, target)
            total_in += os.path.getsize(source_file)
            total_out += os.path.getsize(target)
            print(f"{os.path.relpath(target, out):38s} gain {gain:+5.1f} dB  {os.path.getsize(target) / 1024:6.1f} KB")
    print(f"total: {total_in / 1024:.0f} KB -> {total_out / 1024:.0f} KB")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("source")
    parser.add_argument("out")
    parser.add_argument("--vowels")
    parser.add_argument("--verbs")
    parser.add_argument("--nouns")
    arguments = parser.parse_args()
    main(arguments.source, arguments.out, arguments.vowels, arguments.verbs, arguments.nouns)
