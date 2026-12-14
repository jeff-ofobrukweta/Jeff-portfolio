import type { Certification } from "../types";
import { profile } from "./profile";

const li = profile.linkedinCerts;

/** Coursera verification page for a credential ID */
const coursera = (id: string) => `https://www.coursera.org/account/accomplishments/verify/${id}`;

export const certifications: Certification[] = [
  { title: "Advanced React", issuer: "Meta", date: "Oct 2026", credentialId: "G02JUCT96GG6", url: coursera("G02JUCT96GG6") },
  { title: "React Basics", issuer: "Meta", date: "Oct 2026", credentialId: "342ZC5MX0NCW", url: coursera("342ZC5MX0NCW") },
  { title: "HTML and CSS in Depth", issuer: "Meta", date: "Oct 2026", credentialId: "8J6BKLG8GSWX", url: coursera("8J6BKLG8GSWX") },
  { title: "Version Control", issuer: "Meta", date: "Oct 2026", credentialId: "CWA9NHIQBYA1", url: coursera("CWA9NHIQBYA1") },
  { title: "Programming with JavaScript", issuer: "Meta", date: "Oct 2026", credentialId: "CGIFNX5NJQ1I", url: coursera("CGIFNX5NJQ1I") },
  { title: "Introduction to Front-End Development", issuer: "Meta", date: "Oct 2026", credentialId: "JZCUBZA3TTJR", url: coursera("JZCUBZA3TTJR") },
  { title: "Claude 101", issuer: "Anthropic", date: "Jul 2026", url: "https://verify.skilljar.com/c/9c28ktotbryr", linkLabel: "Show credential" },
  { title: "Reactive Architecture: Introduction to Reactive Systems", issuer: "IBM", date: "Mar 2019", url: "https://courses.cognitiveclass.ai/certificates/edd912a03a12421ea9ad7ecd8d05ded0", linkLabel: "Show credential" },
  { title: "Bertelsmann Cloud Computing Challenge Scholarship", issuer: "Udacity", date: "Oct 2019", url: li, linkLabel: "View on LinkedIn" },
];
