import Link from "next/link";
import { DraftBadge } from "@/shared/components/DraftNotice";
import type { Module } from "../model/Curriculum";
import { isDraft, isModuleAvailable } from "../model/curriculumQueries";

const CARD_CLASSES = "block h-full space-y-2 rounded-xl border border-border p-4";

export function ModuleCard({ module }: { module: Module }) {
  const isAvailable = isModuleAvailable(module);
  const content = (
    <>
      <h3 className="text-base font-semibold">{module.title}</h3>
      <p className="text-sm text-muted-foreground">{module.summary}</p>
      <p className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full border border-border px-2 py-0.5">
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
      className={`${CARD_CLASSES} hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
    >
      {content}
    </Link>
  );
}
