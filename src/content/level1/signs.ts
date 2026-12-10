// Revisado por uma pessoa (D-071). Signs are built from Unicode code points (S-005), never typed. Families
// and sounds follow Gesenius §8 and §10 (vowels) and §6, §12, §13, §14 and §16 (markers), S-004.
const cp = (code: number): string => String.fromCodePoint(code);
const DOTTED_CIRCLE = cp(0x25cc);
/** A sign drawn on a dotted circle, the usual way to show it without a letter. */
const onCircle = (code: number): string => `${DOTTED_CIRCLE}${cp(code)}`;

export type VowelFamily = "A" | "E e I" | "O e U" | "Meias-vogais";

export interface VowelSign {
  readonly id: string;
  readonly sign: string;
  readonly name: string;
  readonly family: VowelFamily;
  readonly sound: string;
}

export const VOWEL_SIGNS: readonly VowelSign[] = [
  { id: "kamatz", sign: onCircle(0x05b8), name: "kamatz", family: "A", sound: "Som de A aberto, como em “pá”. É um A longo." },
  { id: "patach", sign: onCircle(0x05b7), name: "patach", family: "A", sound: "Som de A curto, como em “casa”." },
  { id: "segol", sign: onCircle(0x05b6), name: "segol", family: "E e I", sound: "Som de E aberto, como em “pé”." },
  { id: "tsere", sign: onCircle(0x05b5), name: "tsere", family: "E e I", sound: "Som de E fechado, como em “mês”." },
  { id: "hiriq", sign: onCircle(0x05b4), name: "hiriq", family: "E e I", sound: "Som de I, como em “li”." },
  { id: "holam", sign: onCircle(0x05b9), name: "holam", family: "O e U", sound: "Som de O, como em “bolo”." },
  { id: "kubutz", sign: onCircle(0x05bb), name: "kubutz", family: "O e U", sound: "Som de U curto, como em “luz”." },
  { id: "shureq", sign: `${cp(0x05d5)}${cp(0x05bc)}`, name: "shureq", family: "O e U", sound: "Som de U longo. É a letra vav com um pontinho dentro." },
  { id: "sheva", sign: onCircle(0x05b0), name: "shevá", family: "Meias-vogais", sound: "Quase sem vogal: pode ficar mudo ou soar como uma vogal bem curtinha." },
  { id: "hatef-patach", sign: onCircle(0x05b2), name: "hatef patach", family: "Meias-vogais", sound: "Um A bem curtinho. Aparece sob as letras guturais." },
  { id: "hatef-segol", sign: onCircle(0x05b1), name: "hatef segol", family: "Meias-vogais", sound: "Um E bem curtinho. Aparece sob as letras guturais." },
  { id: "hatef-kamatz", sign: onCircle(0x05b3), name: "hatef kamatz", family: "Meias-vogais", sound: "Um O bem curtinho. Aparece sob as letras guturais." },
];

export interface Marker {
  readonly id: string;
  readonly sign: string;
  readonly name: string;
  /** What the sign does, in one short sentence. */
  readonly role: string;
}

export const MARKERS: readonly Marker[] = [
  { id: "dagesh-forte", sign: onCircle(0x05bc), name: "dagesh forte", role: "Dobra a letra e divide a sílaba nela. Pode estar em quase qualquer letra e sempre vem depois de uma vogal." },
  { id: "dagesh-leve", sign: onCircle(0x05bc), name: "dagesh leve", role: "Só aparece em bet, gimel, dalet, kaf, pe e tav e mostra o som duro. Nunca vem depois de uma vogal: fica no começo da palavra ou depois de um shevá parado." },
  { id: "mapik", sign: `${cp(0x05d4)}${cp(0x05bc)}`, name: "mapik", role: "Mostra que o he no fim da palavra é uma consoante pronunciada." },
  { id: "maqef", sign: cp(0x05be), name: "maqef", role: "Liga duas palavras, que passam a ser lidas juntas." },
  { id: "ponto-shin", sign: `${cp(0x05e9)}${cp(0x05c1)}`, name: "ponto do shin", role: "Ponto no alto à direita: a letra soa “sh”." },
  { id: "ponto-sin", sign: `${cp(0x05e9)}${cp(0x05c2)}`, name: "ponto do sin", role: "Ponto no alto à esquerda: a letra soa “s”." },
  { id: "sof-pasuk", sign: cp(0x05c3), name: "sof pasuk", role: "Aparece no fim de cada versículo." },
];
