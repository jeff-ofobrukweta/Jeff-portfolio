import { certifications } from "../data/certifications";
import { profile } from "../data/profile";

export default function Certifications() {
  return (
    <section className="band" id="certs">
      <div className="wrap">
        <div className="sec-h">
          <h2>Certifications</h2>
          <p>
            Courses completed alongside day-to-day engineering work.{" "}
            <a href={profile.linkedinCerts} className="inline-link">View all on LinkedIn</a>
          </p>
        </div>
        <div className="certs">
          {certifications.map((c) => (
            <div className="cert" key={c.title}>
              <b>{c.title}</b>
              <span>{c.issuer} · {c.date}</span>
              {c.url && (
                <a className="cid" href={c.url}>
                  {c.credentialId ? `Credential ID ${c.credentialId}` : c.linkLabel}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
