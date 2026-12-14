import type { Project } from "../types";
import Gallery from "./Gallery";

const domain = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0];

export default function ProjectCard({ project }: { project: Project }) {
  const p = project;
  return (
    <article className={`case${p.featured ? " key" : ""}`}>
      {p.images.length > 0 && <Gallery images={p.images} />}
      <div className="meta">{p.meta}</div>
      <h3>{p.title}</h3>
      <p>{p.problem}</p>
      <ul>
        {p.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <div className="tags">
        {p.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      {p.url && (
        <a className="ext" href={p.url}>
          Visit {domain(p.url)}
        </a>
      )}
    </article>
  );
}
