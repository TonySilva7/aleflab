import type { WordPart } from "./Passage";

// Tables from the OSHB documentation, "Hebrew Morphology Codes" (S-001), written in Portuguese.
// The names of the verb stems are kept as the documentation spells them.
export type PartRole =
  | "conjuncao"
  | "preposicao"
  | "artigo"
  | "objeto-direto"
  | "substantivo"
  | "verbo"
  | "adjetivo"
  | "pronome"
  | "adverbio"
  | "particula"
  | "sufixo";

export const ROLE_LABELS: Readonly<Record<PartRole, string>> = {
  conjuncao: "conjunção",
  preposicao: "preposição",
  artigo: "artigo",
  "objeto-direto": "marcador de objeto direto",
  substantivo: "substantivo",
  verbo: "verbo",
  adjetivo: "adjetivo",
  pronome: "pronome",
  adverbio: "advérbio",
  particula: "partícula",
  sufixo: "sufixo",
};

const NOUN_TYPES: Readonly<Record<string, string>> = { c: "comum", g: "gentílico", p: "próprio" };
const GENDERS: Readonly<Record<string, string>> = {
  b: "masculino ou feminino",
  c: "comum",
  f: "feminino",
  m: "masculino",
};
const NUMBERS: Readonly<Record<string, string>> = { d: "dual", p: "plural", s: "singular" };
const STATES: Readonly<Record<string, string>> = {
  a: "absoluto",
  c: "construto",
  d: "determinado",
};
const PERSONS: Readonly<Record<string, string>> = {
  "1": "1ª pessoa",
  "2": "2ª pessoa",
  "3": "3ª pessoa",
};
const PARTICLE_TYPES: Readonly<Record<string, string>> = {
  a: "afirmação",
  d: "artigo definido",
  e: "exortação",
  i: "interrogativa",
  j: "interjeição",
  m: "demonstrativa",
  n: "negação",
  o: "marcador de objeto direto",
  r: "relativa",
};
const PRONOUN_TYPES: Readonly<Record<string, string>> = {
  d: "demonstrativo",
  f: "indefinido",
  i: "interrogativo",
  p: "pessoal",
  r: "relativo",
};
const ADJECTIVE_TYPES: Readonly<Record<string, string>> = {
  a: "adjetivo",
  c: "número cardinal",
  g: "gentílico",
  o: "número ordinal",
};
const SUFFIX_TYPES: Readonly<Record<string, string>> = {
  d: "he direcional",
  h: "he paragógico",
  n: "nun paragógico",
  p: "pronominal",
};
export const VERB_STEMS: Readonly<Record<string, string>> = {
  q: "Qal",
  N: "Niphal",
  p: "Piel",
  P: "Pual",
  h: "Hiphil",
  H: "Hophal",
  t: "Hithpael",
  o: "Polel",
  O: "Polal",
  r: "Hithpolel",
  m: "Poel",
  M: "Poal",
  k: "Palel",
  K: "Pulal",
  Q: "Qal passivo",
  l: "Pilpel",
  L: "Polpal",
  f: "Hithpalpel",
  D: "Nithpael",
  j: "Pealal",
  i: "Pilel",
  u: "Hothpaal",
  c: "Tiphil",
  v: "Hishtaphel",
  w: "Nithpalel",
  y: "Nithpoel",
  z: "Hithpoel",
};
export const VERB_FORMS: Readonly<Record<string, string>> = {
  p: "perfeito",
  q: "perfeito sequencial",
  i: "imperfeito",
  w: "imperfeito sequencial",
  h: "cohortativo",
  j: "jussivo",
  v: "imperativo",
  r: "particípio ativo",
  s: "particípio passivo",
  a: "infinitivo absoluto",
  c: "infinitivo construto",
};

const ROLE_BY_LETTER: Readonly<Record<string, PartRole>> = {
  A: "adjetivo",
  C: "conjuncao",
  D: "adverbio",
  N: "substantivo",
  P: "pronome",
  R: "preposicao",
  S: "sufixo",
  T: "particula",
  V: "verbo",
};

/** What a part of a word is: for instance the article, a preposition or a noun. */
export function roleOf(part: WordPart): PartRole {
  if (part.morph.startsWith("Td")) return "artigo";
  if (part.morph.startsWith("To")) return "objeto-direto";
  return ROLE_BY_LETTER[part.morph[0]] ?? "particula";
}

const pick = (table: Readonly<Record<string, string>>, code: string | undefined): string[] =>
  code !== undefined && table[code] ? [table[code]] : [];

function describeNoun(code: string): string[] {
  const [, type, gender, number, state] = code;
  return [
    "substantivo",
    ...pick(NOUN_TYPES, type),
    ...pick(GENDERS, gender),
    ...pick(NUMBERS, number),
    ...pick(STATES, state),
  ];
}

function describeVerb(code: string): string[] {
  const [, stem, form, ...rest] = code;
  const finite =
    form === "p" ||
    form === "q" ||
    form === "i" ||
    form === "w" ||
    form === "h" ||
    form === "j" ||
    form === "v";
  const [person, gender, number, state] = finite ? rest : [undefined, ...rest];
  return [
    "verbo",
    ...pick(VERB_STEMS, stem),
    ...pick(VERB_FORMS, form),
    ...pick(PERSONS, person),
    ...pick(GENDERS, gender),
    ...pick(NUMBERS, number),
    ...pick(STATES, state),
  ];
}

type Describer = (code: string) => string[];

const DESCRIBERS: Readonly<Record<string, Describer>> = {
  N: describeNoun,
  V: describeVerb,
  A: (code) => [
    "adjetivo",
    ...pick(ADJECTIVE_TYPES, code[1]),
    ...pick(GENDERS, code[2]),
    ...pick(NUMBERS, code[3]),
    ...pick(STATES, code[4]),
  ],
  P: (code) => [
    "pronome",
    ...pick(PRONOUN_TYPES, code[1]),
    ...pick(PERSONS, code[2]),
    ...pick(GENDERS, code[3]),
    ...pick(NUMBERS, code[4]),
  ],
  R: (code) => (code[1] === "d" ? ["preposição", "com o artigo escondido"] : ["preposição"]),
  T: (code) => ["partícula", ...pick(PARTICLE_TYPES, code[1])],
  S: (code) => [
    "sufixo",
    ...pick(SUFFIX_TYPES, code[1]),
    ...pick(PERSONS, code[2]),
    ...pick(GENDERS, code[3]),
    ...pick(NUMBERS, code[4]),
  ],
  C: () => ["conjunção"],
  D: () => ["advérbio"],
};

/** The part in plain Portuguese, for instance "substantivo · comum · masculino · plural · absoluto". */
export function describePart(part: WordPart): string {
  const [code] = part.morph.split("/");
  const describe = DESCRIBERS[code[0]];
  return describe ? describe(code).join(" · ") : part.morph;
}

export interface NounAgreement {
  readonly gender: "masculino" | "feminino";
  readonly number: "singular" | "plural" | "dual";
}

const GENDER_NAMES = { m: "masculino", f: "feminino" } as const;
const NUMBER_NAMES = { s: "singular", p: "plural", d: "dual" } as const;

function isKeyOf<T extends object>(
  table: T,
  key: string | undefined,
): key is Extract<keyof T, string> {
  return key !== undefined && key in table;
}

/** Gender and number of a noun part, when its code says them clearly (not "both" or "common"). */
export function nounAgreement(part: WordPart): NounAgreement | undefined {
  if (part.morph[0] !== "N") return undefined;
  const [, , gender, number] = part.morph.split("/")[0];
  if (!isKeyOf(GENDER_NAMES, gender) || !isKeyOf(NUMBER_NAMES, number)) return undefined;
  return { gender: GENDER_NAMES[gender], number: NUMBER_NAMES[number] };
}

const STATE_NAMES = { a: "absoluto", c: "construto", d: "determinado" } as const;

/** The state of a noun part: absolute, construct (linked to the noun after it) or determined. */
export function nounState(part: WordPart): "absoluto" | "construto" | "determinado" | undefined {
  if (part.morph[0] !== "N") return undefined;
  const state = part.morph.split("/")[0][4];
  return isKeyOf(STATE_NAMES, state) ? STATE_NAMES[state] : undefined;
}

export interface VerbForm {
  readonly stem: string;
  readonly form: string;
}

/** The stem (binyan) and the form (perfect, imperfect...) of a verb part, in the names of the OSHB tables. */
export function verbForm(part: WordPart): VerbForm | undefined {
  if (part.morph[0] !== "V") return undefined;
  const [, stem, form] = part.morph;
  return isKeyOf(VERB_STEMS, stem) && isKeyOf(VERB_FORMS, form)
    ? { stem: VERB_STEMS[stem], form: VERB_FORMS[form] }
    : undefined;
}
