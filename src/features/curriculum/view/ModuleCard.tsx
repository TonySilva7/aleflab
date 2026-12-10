import Link from "next/link";
import { DraftBadge } from "@/shared/components/DraftNotice";
import type { Tone } from "@/shared/ui/tones";
import type { Module } from "../model/Curriculum";
import { isDraft, isModuleAvailable } from "../model/curriculumQueries";

const CARD_CLASSES = "flex h-full flex-col gap-3 rounded-3xl border border-border p-5";

export function ModuleCard({ module, tone }: { module: Module; tone: Tone }) {
  const isAvailable = isModuleAvailable(module);
  const content = (
    <>
      <div className="space-y-1">
        <h3 className="text-base font-semibold tracking-tight">{module.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{module.summary}</p>
      </div>
      <p className="mt-auto flex flex-wrap items-center gap-2 text-xs">
        <span
          className={`rounded-full px-3 py-0.5 font-medium ${isAvailable ? `text-tone-ink ${tone.tint}` : "border border-border text-muted-foreground"}`}
        >
          {isAvailable ? "Disponível" : "Em breve"}
        </span>
        {isAvailable && isDraft(module) && <DraftBadge />}
      </p>
    </>
  );

  if (!isAvailable) return <div className={`${CARD_CLASSES} bg-muted/40`}>{content}</div>;
  return (
    <Link
      href={`/modulos/${module.id}`}
      className={`${CARD_CLASSES} bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-18px_rgb(0_0_0/0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none`}
    >
      {content}
    </Link>
  );
}
