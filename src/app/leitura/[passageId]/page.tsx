import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CURRICULUM } from "@/content/curriculum";
import { passageAudio, WORD_AUDIO } from "@/content/audio/audioClips";
import { findPassage, PASSAGES } from "@/content/passages";
import { READING_NOTES } from "@/content/reading/notes";
import { PASSAGE_TRANSLATIONS } from "@/content/reading/translations";
import { findModuleOfPassage, isDraft } from "@/features/curriculum/model/curriculumQueries";
import { ReadingScreen } from "@/features/reading/view/ReadingScreen";
import { DraftNotice } from "@/shared/components/DraftNotice";

// Static export: every passage page is generated at build time; unknown ids are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PASSAGES.map((passage) => ({ passageId: passage.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/leitura/[passageId]">): Promise<Metadata> {
  const { passageId } = await params;
  return { title: findPassage(passageId)?.title ?? "Leitura" };
}

export default async function ReadingPage({ params }: PageProps<"/leitura/[passageId]">) {
  const { passageId } = await params;
  const passage = findPassage(passageId);
  if (!passage) notFound();
  const courseModule = findModuleOfPassage(CURRICULUM, passageId);
  return (
    <div className="space-y-6">
      {courseModule && isDraft(courseModule) && <DraftNotice />}
      <ReadingScreen
        passage={passage}
        notes={READING_NOTES}
        translation={PASSAGE_TRANSLATIONS[passageId]}
        audio={passageAudio(passageId)}
        wordAudio={WORD_AUDIO}
      />
    </div>
  );
}
