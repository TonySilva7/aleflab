import type { DeckGroup } from "@/features/flashcards/model/DeckGroup";
import { isDraft } from "@/features/curriculum/model/curriculumQueries";
import { CURRICULUM } from "./curriculum";
import { findDeck } from "./decks";

/** The decks of each module that has any, in the order of the trail. */
export const DECK_GROUPS: readonly DeckGroup[] = CURRICULUM.modules.flatMap((module) => {
  const decks = module.deckIds.flatMap((deckId) => findDeck(deckId) ?? []);
  return decks.length > 0 ? [{ id: module.id, title: module.title, isDraft: isDraft(module), decks }] : [];
});
