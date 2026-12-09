import type { ReadingNote } from "@/features/reading/model/ReadingNote";

// TODO(conteúdo): draft (docs/content-todo.md). These remarks come from the table of the
// reading of Gênesis 1:14-15 in the spec (section 6.4), rewritten for children.
const P = "genesis-1-14-15";

export const READING_NOTES: readonly ReadingNote[] = [
  { passageId: P, verse: 14, wordIndex: 1, note: "O hatef segol está sob uma gutural e não conta como vogal. A palavra tem duas sílabas: e·lo·him." },
  { passageId: P, verse: 14, wordIndex: 4, note: "O ayin do fim não se ouve, mas o patach é lido antes dele: bir·ki·a." },
  { passageId: P, verse: 14, wordIndex: 5, note: "O artigo ha- vem grudado, e a letra seguinte ganha um dagesh forte." },
  { passageId: P, verse: 14, wordIndex: 7, note: "É a palavra “entre”. Aqui o bet leva dagesh." },
  { passageId: P, verse: 14, wordIndex: 8, note: "O artigo ha- vem grudado, e a letra seguinte ganha um dagesh forte." },
  { passageId: P, verse: 14, wordIndex: 9, note: "É a mesma palavra “entre”. O “e” vem antes, e o bet perde o dagesh e soa v." },
  { passageId: P, verse: 14, wordIndex: 10, note: "O artigo ha- vem grudado, e a letra seguinte ganha um dagesh forte." },
  { passageId: P, verse: 14, wordIndex: 13, note: "O ayin leva um hatef patach: u·le·mo·a·dim." },
  { passageId: P, verse: 15, wordIndex: 5, note: "O maqef liga esta palavra à próxima: al-ha·a·retz." },
  { passageId: P, verse: 15, wordIndex: 6, note: "O alef rejeita o dagesh forte, então o artigo se alonga para kamatz: ha·a·retz." },
  { passageId: P, verse: 15, wordIndex: 7, note: "O maqef liga esta palavra à próxima: vai·hi-chen." },
];
