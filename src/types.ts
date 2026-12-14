export type Filter = "arch" | "int" | "cms" | "mob";

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  title: string;
  url?: string;
  meta: string;
  featured: boolean;
  filters: Filter[];
  problem: string;
  bullets: string[];
  stack: string[];
  images: ProjectImage[];
}

export interface Job {
  company: string;
  role: string;
  /** Decimal year, e.g. 2023.58 for Aug 2023 */
  start: number;
  end: number;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
  linkLabel?: string;
}

export interface SkillGroup {
  title: string;
  items: string;
}

export interface Recommendation {
  name: string;
  /** Avatar image path under public/, if any */
  photo?: string;
  /** LinkedIn profile, if known */
  url?: string;
  /** Their headline, shortened */
  role: string;
  /** How we worked together, and when the recommendation was written */
  relationship: string;
  /** Quote, one string per paragraph */
  text: string[];
}
