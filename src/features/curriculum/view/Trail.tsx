import type { Curriculum, Level } from "../model/Curriculum";
import { modulesOfLevel } from "../model/curriculumQueries";
import { ModuleCard } from "./ModuleCard";

function LevelSection({ level, curriculum }: { level: Level; curriculum: Curriculum }) {
  const headingId = `level-${level.id}`;
  return (
    <section aria-labelledby={headingId} className="space-y-4">
      <div>
        <h2 id={headingId} className="text-xl font-semibold">
          Nível {level.order} · {level.title}
        </h2>
        <p className="text-muted-foreground">{level.goal}</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {modulesOfLevel(curriculum, level.id).map((module) => (
          <li key={module.id}>
            <ModuleCard module={module} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The four levels, each with its modules, in the order the course suggests. */
export function Trail({ curriculum }: { curriculum: Curriculum }) {
  return (
    <div className="space-y-10">
      {curriculum.levels.map((level) => (
        <LevelSection key={level.id} level={level} curriculum={curriculum} />
      ))}
    </div>
  );
}
