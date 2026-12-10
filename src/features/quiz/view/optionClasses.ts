export interface OptionState {
  isAnswered: boolean;
  isCorrectAnswer: boolean;
  isChosen: boolean;
}

/** After the answer, the right option is tinted sage and a wrong choice clay; the text says it too. */
export function optionClasses({ isAnswered, isCorrectAnswer, isChosen }: OptionState): string {
  if (isAnswered && isCorrectAnswer) return "border-tone-sage-edge bg-tone-sage/45";
  if (isAnswered && isChosen) return "border-tone-clay-edge bg-tone-clay/45";
  if (isAnswered) return "border-border bg-card opacity-70";
  return "border-border bg-card hover:bg-muted has-[:checked]:border-foreground/40 has-[:checked]:bg-muted";
}
