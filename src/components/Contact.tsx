import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section className="band" id="contact">
      <div className="wrap contact">
        <div>
          <h2>Let's build something</h2>
          <p className="contact-lead">
            Open to front end, full stack and hands-on lead roles in the UK, hybrid or remote. Based in {profile.location}.
          </p>
        </div>
        <dl>
          <dt>Email</dt>
          <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
          <dt>Phone</dt>
          <dd>{profile.phone}</dd>
          <dt>GitHub</dt>
          <dd><a href={profile.github}>{profile.github.replace("https://", "")}</a></dd>
        </dl>
      </div>
    </section>
  );
}
