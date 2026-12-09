/** Marks an option after the question was answered, with text, so color is never the only cue. */
export function AnswerMark({
  isCorrectAnswer,
  isChosen,
}: {
  isCorrectAnswer: boolean;
  isChosen: boolean;
}) {
  if (isCorrectAnswer) return <span className="ms-2 text-sm font-medium">✓ Resposta certa</span>;
  if (isChosen) return <span className="ms-2 text-sm font-medium">✗ Sua resposta</span>;
  return null;
}
