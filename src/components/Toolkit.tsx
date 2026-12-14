import { skills } from "../data/skills";

export default function Toolkit() {
  return (
    <section className="band" id="skills">
      <div className="wrap">
        <div className="sec-h">
          <h2>Toolkit</h2>
          <p>The tools I reach for, grouped by the job they do.</p>
        </div>
        <div className="skills">
          {skills.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <p>{g.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
