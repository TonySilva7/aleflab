import { HEBREW_SAMPLES } from "../hebrewSamples";

function verse(number: 14 | 15): readonly string[] {
  const sample = HEBREW_SAMPLES.find((candidate) => candidate.id.startsWith(`genesis-1-${number}`));
  return (sample?.text ?? "").split(" ");
}

const verse14 = verse(14);
const verse15 = verse(15);

/** Words quoted in the lessons, taken from the verses of the spec (Gênesis 1:14-15), never typed. */
export const SPEC_WORDS = {
  /** "entre", with the dagesh in the bet. */
  ben: verse14[7],
  /** "e entre": the bet loses the dagesh. */
  uven: verse14[9],
  /** "os céus": dagesh forte in the shin. */
  hashamayim: verse14[5],
  /** "sobre a terra": two words joined by a maqef. */
  alHaaretz: verse15[5],
} as const;

/** "ser alto", with the mapik in the final he (spec 6.2). */
export const GAVOAH = HEBREW_SAMPLES.find((sample) => sample.id.startsWith("patach-furtivo-18"))?.text ?? "";
