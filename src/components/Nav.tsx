import { profile } from "../data/profile";

const links = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#certs", label: "Certifications" },
  { href: "#career", label: "Career" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <nav aria-label="Main">
      <div className="wrap">
        <b>{profile.name}</b>
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
