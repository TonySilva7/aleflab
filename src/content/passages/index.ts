import type { Passage } from "@/features/hebrew/model/Passage";
import { GENESIS_PASSAGES } from "./genesis1";

/** Every passage offered for reading; a new passage is a new file added to this list. */
export const PASSAGES: readonly Passage[] = GENESIS_PASSAGES;

export function findPassage(passageId: string): Passage | undefined {
  return PASSAGES.find((passage) => passage.id === passageId);
}
