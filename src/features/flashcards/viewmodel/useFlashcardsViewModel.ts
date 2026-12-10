import { useState } from "react";
import type { SaveResult } from "@/features/progress/model/ProgressRepository";
import type { ProgressSnapshot } from "@/features/progress/model/ProgressSnapshot";
import { useActivityRecorder } from "@/features/progress/viewmodel/useActivityRecorder";
import { useProgressRepository } from "@/features/progress/viewmodel/ProgressRepositoryContext";
import { useClock } from "@/shared/hooks/ClockContext";
import type { Card, Deck } from "../model/Card";
import { leitnerScheduler } from "../model/LeitnerScheduler";
import { reviewCard } from "../model/reviewCard";
import type { ReviewRating } from "../model/ReviewRating";
import type { ReviewScheduler } from "../model/ReviewScheduler";
import { buildStudyQueue, type StudyMode } from "../model/studyQueue";
import { summarizeDeck } from "../model/summarizeDeck";

interface SessionState {
  readonly snapshot: ProgressSnapshot;
  readonly mode: StudyMode;
  readonly queue: readonly Card[];
  readonly position: number;
  readonly isFlipped: boolean;
  readonly startedAt: Date;
  readonly hasSaveError: boolean;
}

interface SessionStart {
  readonly deck: Deck;
  readonly snapshot: ProgressSnapshot;
  readonly startedAt: Date;
  readonly mode: StudyMode;
}

function beginSession({ deck, snapshot, startedAt, mode }: SessionStart): SessionState {
  const queue = buildStudyQueue(deck, snapshot, { now: startedAt, mode });
  return { snapshot, mode, queue, position: 0, isFlipped: false, startedAt, hasSaveError: false };
}

function afterRating(
  state: SessionState,
  snapshot: ProgressSnapshot,
  saved: SaveResult,
): SessionState {
  return {
    ...state,
    snapshot,
    position: state.position + 1,
    isFlipped: false,
    hasSaveError: !saved.ok,
  };
}

function currentCardOf(state: SessionState): Card | undefined {
  return state.queue[state.position];
}

/** What the View shows; derived from the state, never stored. */
function describeSession(deck: Deck, state: SessionState) {
  return {
    deckTitle: deck.title,
    mode: state.mode,
    currentCard: currentCardOf(state),
    isFlipped: state.isFlipped,
    position: state.position,
    queueSize: state.queue.length,
    isFinished: currentCardOf(state) === undefined,
    summary: summarizeDeck(deck, state.snapshot, state.startedAt),
    hasSaveError: state.hasSaveError,
  };
}

/**
 * State and actions of one study screen. Reads the saved progress once, when the
 * screen mounts; it must therefore only mount in the browser (see ClientOnly).
 */
export function useFlashcardsViewModel(deck: Deck, scheduler: ReviewScheduler = leitnerScheduler) {
  const repository = useProgressRepository();
  const clock = useClock();
  const activity = useActivityRecorder();
  const [state, setState] = useState(() =>
    beginSession({ deck, snapshot: repository.load(), startedAt: clock.now(), mode: "due" }),
  );

  const flip = () => {
    if (currentCardOf(state)) setState({ ...state, isFlipped: !state.isFlipped });
  };

  const rate = (rating: ReviewRating) => {
    const card = currentCardOf(state);
    if (!card || !state.isFlipped) return;
    const snapshot = reviewCard({
      snapshot: state.snapshot,
      cardId: card.id,
      rating,
      now: clock.now(),
      scheduler,
    });
    setState(afterRating(state, snapshot, repository.save(snapshot)));
    activity.recordStudy();
  };

  const startSession = (mode: StudyMode) => {
    setState(beginSession({ deck, snapshot: state.snapshot, startedAt: clock.now(), mode }));
  };

  return { ...describeSession(deck, state), flip, rate, startSession };
}
