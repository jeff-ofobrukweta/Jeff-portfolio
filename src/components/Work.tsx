import { useState } from "react";
import { projects } from "../data/projects";
import type { Filter } from "../types";
import ProjectCard from "./ProjectCard";

const filters: { id: Filter | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "arch", label: "Architecture" },
  { id: "int", label: "APIs and integrations" },
  { id: "cms", label: "CMS and marketing" },
  { id: "mob", label: "Mobile" },
];

export default function Work() {
  const [filter, setFilter] = useState<Filter | "all">("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.filters.includes(filter));

  return (
    <section className="band" id="work">
      <div className="wrap">
        <div className="sec-h">
          <h2>Selected work</h2>
          <p>What each project needed, and what I built with my own hands. Client names are linked to their public sites.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button key={f.id} id={`f-${f.id}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="grid" id="cases">
          {shown.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
