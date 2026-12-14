import { profile } from "../data/profile";
import ArchitectureDiagram from "./ArchitectureDiagram";

export default function Hero() {
  return (
    <header className="band">
      <div className="wrap hero">
        <div>
          <h1>{profile.headline}</h1>
          <p className="lead">{profile.intro}</p>
          <div className="cta">
            <a className="btn red" href="#work">See selected work</a>
            <a className="btn" href={profile.github}>GitHub</a>
          </div>
          <div className="facts">
            {profile.facts.map((f) => (
              <div key={f.value}>
                <strong>{f.value}</strong>
                {f.label}
              </div>
            ))}
          </div>
        </div>
        <ArchitectureDiagram />
      </div>
    </header>
  );
}
