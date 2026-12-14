import { recommendations, recommendationsUrl } from "../data/recommendations";

/** Initials from a name, ignoring credentials such as "MSc." */
const initials = (name: string) => {
  const words = name.replace(/,/g, "").split(/\s+/).filter((w) => /^[A-Za-z]/.test(w) && !w.endsWith("."));
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
};

export default function Recommendations() {
  return (
    <section className="band" id="recs">
      <div className="wrap">
        <div className="sec-h">
          <h2>Recommendations</h2>
          <p>
            What colleagues and managers have said about working with me.{" "}
            <a href={recommendationsUrl} className="inline-link">Read them on LinkedIn</a>
          </p>
        </div>
        <div className="recs">
          {recommendations.map((r) => (
            <figure className="rec" key={r.name}>
              <blockquote>
                {r.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </blockquote>
              <figcaption>
                <span className="ava" aria-hidden="true">
                  {r.photo ? (
                    <img src={`${import.meta.env.BASE_URL}${r.photo}`} alt="" width={44} height={44} loading="lazy" />
                  ) : (
                    initials(r.name)
                  )}
                </span>
                <span className="who2">
                  <b>{r.url ? <a href={r.url} aria-label={`${r.name} on LinkedIn`}>{r.name}</a> : r.name}</b>
                  <span>{r.role}</span>
                  <span>{r.relationship}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
