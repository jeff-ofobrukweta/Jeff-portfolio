import type { Certification } from "../types";
import { profile } from "./profile";

const li = profile.linkedinCerts;

export const certifications: Certification[] = [
  { title: "Advanced React", issuer: "Meta", date: "Oct 2026", credentialId: "G02JUCT96GG6", url: li },
  { title: "React Basics", issuer: "Meta", date: "Oct 2026", credentialId: "342ZC5MX0NCW", url: li },
  { title: "HTML and CSS in Depth", issuer: "Meta", date: "Oct 2026", credentialId: "8J6BKLG8GSWX", url: li },
  { title: "Version Control", issuer: "Meta", date: "Oct 2026", credentialId: "CWA9NHIQBYA1", url: li },
  { title: "Programming with JavaScript", issuer: "Meta", date: "Oct 2026", credentialId: "CGIFNX5NJQ1I", url: li },
  { title: "Introduction to Front-End Development", issuer: "Meta", date: "Oct 2026", credentialId: "JZCUBZA3TTJR", url: li },
  { title: "Claude 101", issuer: "Anthropic", date: "Jul 2026", url: "https://verify.skilljar.com/c/9c28ktotbryr", linkLabel: "Show credential" },
  { title: "Reactive Architecture: Introduction to Reactive Systems", issuer: "IBM", date: "Mar 2019", url: li, linkLabel: "View on LinkedIn" },
  { title: "Bertelsmann Cloud Computing Challenge Scholarship", issuer: "Udacity", date: "Oct 2019", url: li, linkLabel: "View on LinkedIn" },
];
