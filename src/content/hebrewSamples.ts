export interface HebrewSample {
  readonly id: string;
  /** Section of docs/spec/aleflab-spec.md the text was copied from. */
  readonly specSection: string;
  readonly text: string;
}

/**
 * Hebrew strings extracted verbatim from docs/spec/aleflab-spec.md (section 6).
 * Never retype or normalize them: hebrewSamples.test.ts checks each one against
 * the spec. Human review of the niqqud is tracked in docs/content-todo.md.
 */
export const HEBREW_SAMPLES: readonly HebrewSample[] = [
  { id: "syllable-table-0", specSection: "6.1", text: "אָב" },
  { id: "syllable-table-1", specSection: "6.1", text: "בֵּן" },
  { id: "syllable-table-2", specSection: "6.1", text: "בַּת" },
  { id: "syllable-table-3", specSection: "6.1", text: "אִישׁ" },
  { id: "syllable-table-4", specSection: "6.1", text: "נָשִׁים" },
  { id: "syllable-table-5", specSection: "6.1", text: "אַלְמָנָה" },
  { id: "syllable-table-6", specSection: "6.1", text: "שֶׁקֶל" },
  { id: "syllable-table-7", specSection: "6.1", text: "שָׁאוּל" },
  { id: "syllable-table-8", specSection: "6.1", text: "נִמְצָא" },
  { id: "syllable-table-9", specSection: "6.1", text: "מְרַחֶפֶת" },
  { id: "syllable-table-10", specSection: "6.1", text: "אֱלֹהִים" },
  { id: "syllable-table-11", specSection: "6.1", text: "יַבְדֵּל" },
  { id: "syllable-table-12", specSection: "6.1", text: "בֹּקֶר" },
  { id: "syllable-table-13", specSection: "6.1", text: "הַשָּׁמַיִם" },
  { id: "syllable-table-14", specSection: "6.1", text: "לַיְלָה" },
  { id: "patach-furtivo-15", specSection: "6.2", text: "רוּחַ" },
  { id: "patach-furtivo-16", specSection: "6.2", text: "רָקִיעַ" },
  { id: "patach-furtivo-17", specSection: "6.2", text: "נֹחַ" },
  { id: "patach-furtivo-18", specSection: "6.2", text: "גָּבֹהַּ" },
  { id: "genesis-1-14-19", specSection: "6.4", text: "וַיֹּאמֶר אֱלֹהִים יְהִי מְאֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהַבְדִּיל בֵּין הַיּוֹם וּבֵין הַלָּיְלָה וְהָיוּ לְאֹתֹת וּלְמוֹעֲדִים וּלְיָמִים וְשָׁנִים׃" },
  { id: "genesis-1-15-20", specSection: "6.4", text: "וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהָאִיר עַל־הָאָרֶץ וַיְהִי־כֵן׃" },
];
