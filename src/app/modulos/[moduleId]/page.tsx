import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CURRICULUM } from "@/content/curriculum";
import { findDeck } from "@/content/decks";
import { findFlowchart, findFlowchartCases } from "@/content/flowcharts";
import { findLesson } from "@/content/lessons";
import { findPassage } from "@/content/passages";
import { findQuiz } from "@/content/quiz";
import { findModule, sourcesOf } from "@/features/curriculum/model/curriculumQueries";
import { ModuleDetail } from "@/features/curriculum/view/ModuleDetail";

// Static export: every module page is generated at build time; unknown ids are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return CURRICULUM.modules.map((module) => ({ moduleId: module.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/modulos/[moduleId]">): Promise<Metadata> {
  const { moduleId } = await params;
  return { title: findModule(CURRICULUM, moduleId)?.title ?? "Módulo" };
}

export default async function ModulePage({ params }: PageProps<"/modulos/[moduleId]">) {
  const { moduleId } = await params;
  const courseModule = findModule(CURRICULUM, moduleId);
  if (!courseModule) notFound();
  const level = CURRICULUM.levels.find((candidate) => candidate.id === courseModule.levelId);
  const decks = courseModule.deckIds.flatMap((deckId) => findDeck(deckId) ?? []);
  const quizzes = courseModule.quizIds.flatMap((quizId) => findQuiz(quizId) ?? []);
  return (
    <ModuleDetail
      module={courseModule}
      levelTitle={level ? `Nível ${level.order} · ${level.title}` : ""}
      lessons={courseModule.lessonIds.flatMap((lessonId) => findLesson(lessonId) ?? [])}
      flowcharts={courseModule.flowchartIds.flatMap(
        (flowchartId) => findFlowchart(flowchartId) ?? [],
      )}
      flowchartCases={Object.fromEntries(
        courseModule.flowchartIds.map((flowchartId) => [
          flowchartId,
          findFlowchartCases(flowchartId),
        ]),
      )}
      passages={courseModule.passageIds.flatMap((passageId) => {
        const passage = findPassage(passageId);
        return passage
          ? [
              {
                id: passage.id,
                title: passage.title,
                description: `${passage.verses.length} versículos para ler com camadas`,
              },
            ]
          : [];
      })}
      decks={decks}
      quizzes={quizzes}
      sources={sourcesOf(CURRICULUM, courseModule)}
    />
  );
}
