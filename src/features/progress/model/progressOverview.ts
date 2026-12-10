import type { Curriculum, LevelId, Module } from "@/features/curriculum/model/Curriculum";
import type { Deck } from "@/features/flashcards/model/Card";
import { bestPercent, currentStreak, type ActivityLog } from "./ActivityLog";
import { findCardProgress, type ProgressSnapshot } from "./ProgressSnapshot";

/** A card in this Leitner box or a higher one counts as learned. */
export const LEARNED_FROM_BOX = 4;
/** Below this percentage of right answers, a module is a weak point. */
export const WEAK_BELOW_PERCENT = 70;
/** Fewer answers than this say too little to call something a weak point. */
export const MIN_ANSWERS_FOR_WEAKNESS = 5;
const MAX_WEAK_POINTS = 5;

export interface ModuleProgress {
  readonly moduleId: string;
  readonly levelId: LevelId;
  readonly title: string;
  readonly cardsTotal: number;
  readonly cardsStudied: number;
  readonly cardsLearned: number;
  readonly answers: number;
  /** Percentage of right answers on the cards, or undefined before any answer. */
  readonly accuracyPercent?: number;
  readonly quizzesTotal: number;
  readonly quizzesDone: number;
  /** Mean of the best score of each quiz of the module that was finished. */
  readonly quizPercent?: number;
}

export interface LevelProgress {
  readonly levelId: LevelId;
  readonly order: number;
  readonly title: string;
  readonly cardsTotal: number;
  readonly cardsStudied: number;
  readonly cardsLearned: number;
  readonly quizzesTotal: number;
  readonly quizzesDone: number;
  readonly modules: readonly ModuleProgress[];
}

export interface ProgressOverview {
  readonly streak: number;
  readonly studyDays: number;
  readonly levels: readonly LevelProgress[];
  /** Modules where the learner is going worst, worst first. */
  readonly weakPoints: readonly ModuleProgress[];
}

export interface OverviewInput {
  readonly curriculum: Curriculum;
  readonly decks: readonly Deck[];
  readonly snapshot: ProgressSnapshot;
  readonly activity: ActivityLog;
  readonly today: Date;
}

const sum = (values: readonly number[]): number =>
  values.reduce((total, value) => total + value, 0);
const percentOf = (part: number, whole: number): number => Math.round((part / whole) * 100);

function moduleProgress(
  module: Module,
  { decks, snapshot, activity }: OverviewInput,
): ModuleProgress {
  const cards = decks
    .filter((deck) => module.deckIds.includes(deck.id))
    .flatMap((deck) => deck.cards);
  const studied = cards.flatMap((card) => findCardProgress(snapshot, card.id) ?? []);
  const right = sum(studied.map((progress) => progress.right));
  const answers = right + sum(studied.map((progress) => progress.wrong));
  const quizScores = module.quizIds.flatMap((quizId) => bestPercent(activity, quizId) ?? []);
  return {
    moduleId: module.id,
    levelId: module.levelId,
    title: module.title,
    cardsTotal: cards.length,
    cardsStudied: studied.length,
    cardsLearned: studied.filter((progress) => progress.box >= LEARNED_FROM_BOX).length,
    answers,
    accuracyPercent: answers === 0 ? undefined : percentOf(right, answers),
    quizzesTotal: module.quizIds.length,
    quizzesDone: quizScores.length,
    quizPercent:
      quizScores.length === 0 ? undefined : Math.round(sum(quizScores) / quizScores.length),
  };
}

function isWeak(progress: ModuleProgress): boolean {
  const weakCards =
    progress.accuracyPercent !== undefined &&
    progress.answers >= MIN_ANSWERS_FOR_WEAKNESS &&
    progress.accuracyPercent < WEAK_BELOW_PERCENT;
  const weakQuiz = progress.quizPercent !== undefined && progress.quizPercent < WEAK_BELOW_PERCENT;
  return weakCards || weakQuiz;
}

/** The lowest of the scores the learner has in the module; used to order the weak points. */
function lowestScore(progress: ModuleProgress): number {
  return Math.min(progress.accuracyPercent ?? 100, progress.quizPercent ?? 100);
}

export function buildProgressOverview(input: OverviewInput): ProgressOverview {
  const modules = input.curriculum.modules.map((module) => moduleProgress(module, input));
  const levels = input.curriculum.levels.map((level): LevelProgress => {
    const own = modules.filter((module) => module.levelId === level.id);
    return {
      levelId: level.id,
      order: level.order,
      title: level.title,
      cardsTotal: sum(own.map((module) => module.cardsTotal)),
      cardsStudied: sum(own.map((module) => module.cardsStudied)),
      cardsLearned: sum(own.map((module) => module.cardsLearned)),
      quizzesTotal: sum(own.map((module) => module.quizzesTotal)),
      quizzesDone: sum(own.map((module) => module.quizzesDone)),
      modules: own,
    };
  });
  return {
    streak: currentStreak(input.activity, input.today),
    studyDays: input.activity.studyDays.length,
    levels,
    weakPoints: modules
      .filter(isWeak)
      .sort((a, b) => lowestScore(a) - lowestScore(b))
      .slice(0, MAX_WEAK_POINTS),
  };
}
