// TODO(conteúdo): draft (docs/content-todo.md). Which picture goes with which vocabulary word.
// The pictures are Twemoji graphics (CC BY 4.0, see public/emoji/LICENSE-GRAPHICS.txt); the value is
// the name of the file in public/emoji, without ".svg". They only illustrate the meaning that the
// lexicon gives (S-003); they never add meaning. Words that cannot be pictured honestly have no
// entry on purpose: God (H430) and every name or title of God, abstract ideas (glory, holiness,
// kindness), kinship words that no picture can show without suggesting something else (father,
// brother), and words whose picture would teach a wrong idea.
export const WORD_VISUALS: Readonly<Record<string, string>> = {
  H120: "1f9d1", // adam: homem; ser humano
  H376: "1f468", // ish: homem
  H802: "1f469", // isha: mulher
  H1121: "1f466", // ben: filho
  H1323: "1f467", // bat: filha
  H5971: "1f465", // am: povo
  H4428: "1f451", // melech: rei
  H8064: "1f30c", // shamayim: céus
  H776: "1f30d", // eretz: terra
  H3117: "2600", // yom: dia
  H3915: "1f319", // layil: noite
  H4325: "1f4a7", // mayim: água
  H7307: "1f4a8", // ruach: espírito; vento
  H784: "1f525", // esh: fogo
  H3220: "1f30a", // yam: mar
  H2022: "26f0", // har: monte
  H7704: "1f33e", // sade: campo
  H6086: "1f333", // etz: árvore; madeira
  H68: "1faa8", // even: pedra
  H2320: "1f311", // chodesh: mês; lua nova
  H6256: "23f3", // et: tempo
  H3027: "270b", // yad: mão
  H5869: "1f441", // ayin: olho
  H6310: "1f444", // pe: boca
  H7272: "1f9b6", // regel: pé
  H3820: "2764", // lev: coração
  H6440: "1f642", // panim: rosto
  H1818: "1fa78", // dam: sangue
  H1320: "1f969", // basar: carne; corpo
  H6963: "1f5e3", // kol: voz; som
  H1004: "1f3e0", // bayit: casa
  H5892: "1f3d8", // ir: cidade
  H4725: "1f4cd", // makom: lugar
  H168: "26fa", // ohel: tenda
  H8179: "1f6aa", // sha'ar: portão
  H4057: "1f3dc", // midbar: deserto
  H3899: "1f35e", // lechem: pão; comida
  H3701: "1fa99", // kesef: prata; dinheiro
  H6629: "1f411", // tzon: rebanho
  H1285: "1f91d", // berit: aliança
  H4941: "2696", // mishpat: julgamento; justiça
  H7965: "1f54a", // shalom: paz
  H2896: "1f44d", // tov: bom
  H7451: "1f44e", // ra: mau
  H259: "261d", // echad: um
  H559: "1f4ac", // amar: dizer
  H7200: "1f440", // ra'a: ver
  H8085: "1f442", // shama: ouvir
  H1696: "1f5e3", // davar: falar
  H6213: "1f528", // asa: fazer
  H5414: "1f932", // natan: dar
  H398: "1f37d", // achal: comer
  H3427: "1fa91", // yashav: sentar; morar
  H1980: "1f6b6", // halach: andar
  H5927: "2b06", // ala: subir
  H3381: "2b07", // yarad: descer
  H3205: "1f476", // yalad: gerar; dar à luz
  H8104: "1f6e1", // shamar: guardar; cuidar
  H4672: "1f50d", // matza: achar; encontrar
  H1129: "1f9f1", // bana: construir
  H4427: "1f451", // malach: reinar
  H1288: "1f64f", // barach: abençoar
  H3372: "1f628", // yare: temer
  H2142: "1f4ad", // zachar: lembrar
  H2421: "1f331", // chaya: viver
  H5975: "1f9cd", // amad: ficar de pé
};

export function visualOf(wordId: string): string | undefined {
  return WORD_VISUALS[wordId];
}
