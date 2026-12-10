import type { Letter } from "@/features/hebrew/model/Letter";

// Revisado por uma pessoa (D-071). Letters come from the Unicode Hebrew block (S-005) and are built from
// their code points, never typed. Names follow the Unicode character names written with the
// project's simple spelling; sounds are plain-language descriptions of the pronunciation column
// of Gesenius §5 and §6 (S-004). Needs human review (docs/content-todo.md).
const cp = (code: number): string => String.fromCodePoint(code);

const SHIN = cp(0x05e9);
const SHIN_DOT = cp(0x05c1);
const SIN_DOT = cp(0x05c2);

export const LETTERS: readonly Letter[] = [
  { id: "alef", letter: cp(0x05d0), name: "alef", sound: "Quase sem som: é uma pausa suave, como o “h” mudo de “hora”." },
  { id: "bet", letter: cp(0x05d1), name: "bet", sound: "Som de B, como em “bola”. Sem o pontinho (dagesh) dentro, pode soar como V." },
  { id: "gimel", letter: cp(0x05d2), name: "gimel", sound: "Som de G, como em “gato”." },
  { id: "dalet", letter: cp(0x05d3), name: "dalet", sound: "Som de D, como em “dado”." },
  { id: "he", letter: cp(0x05d4), name: "he", sound: "Um H soprado, como o “h” do inglês “hello”. No fim da palavra, muitas vezes não se pronuncia." },
  { id: "vav", letter: cp(0x05d5), name: "vav", sound: "Soa como V ou como U (no hebraico antigo, como o “w” do inglês “water”)." },
  { id: "zayin", letter: cp(0x05d6), name: "zayin", sound: "Som de Z, como em “zebra”." },
  { id: "chet", letter: cp(0x05d7), name: "chet", sound: "Um som forte e rouco, feito no fundo da garganta, como o “j” do espanhol." },
  { id: "tet", letter: cp(0x05d8), name: "tet", sound: "Um T firme, feito com mais força que o T comum." },
  { id: "yod", letter: cp(0x05d9), name: "yod", sound: "Som de I (ou Y), como em “iogurte”." },
  { id: "kaf", letter: cp(0x05db), name: "kaf", sound: "Som de K, como em “casa”. Sem o pontinho dentro, soa como um “ch” rouco.", finalForm: cp(0x05da) },
  { id: "lamed", letter: cp(0x05dc), name: "lamed", sound: "Som de L, como em “lua”." },
  { id: "mem", letter: cp(0x05de), name: "mem", sound: "Som de M, como em “mala”.", finalForm: cp(0x05dd) },
  { id: "nun", letter: cp(0x05e0), name: "nun", sound: "Som de N, como em “navio”.", finalForm: cp(0x05df) },
  { id: "samech", letter: cp(0x05e1), name: "samech", sound: "Som de S, como em “sapo”." },
  { id: "ayin", letter: cp(0x05e2), name: "ayin", sound: "Um som forte da garganta, mais forte que o do alef. É difícil de imitar, mas não se deve omitir." },
  { id: "pe", letter: cp(0x05e4), name: "pe", sound: "Som de P, como em “pato”. Sem o pontinho dentro, soa como F.", finalForm: cp(0x05e3) },
  { id: "tzadi", letter: cp(0x05e6), name: "tzadi", sound: "Um S forte e firme, escrito tz.", finalForm: cp(0x05e5) },
  { id: "qof", letter: cp(0x05e7), name: "qof", sound: "Um K feito mais atrás na garganta que o K comum." },
  { id: "resh", letter: cp(0x05e8), name: "resh", sound: "Som de R." },
  { id: "shin", letter: SHIN, name: "shin", sound: `Com o ponto no alto à direita (${SHIN}${SHIN_DOT}) soa “sh”, como em “chá”. Com o ponto no alto à esquerda (${SHIN}${SIN_DOT}) soa “s”.` },
  { id: "tav", letter: cp(0x05ea), name: "tav", sound: "Som de T, como em “tapete”." },
];
