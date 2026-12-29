import type { SkillGroup } from "../types";

export const skills: SkillGroup[] = [
  { title: "Front end", items: "HTML, CSS, JavaScript, TypeScript, React, Next.js, Vue.js and Nuxt, Astro, Redux Toolkit, Pinia, Tailwind CSS, Web Components, design systems" },
  { title: "Architecture", items: "Module Federation microfrontends, domain-driven front end structure, GraphQL federation, API gateways (Kong), circuit breakers" },
  { title: "Back end and data", items: "Node.js (Express, Fastify, TypeGraphQL), Java and Spring Boot (JPA, Spring Data Redis), PHP, C# and ASP.NET (Razor), Go fixes, REST and GraphQL APIs, Server-Sent Events, PostgreSQL, MySQL, MongoDB, Redis, Algolia, Firebase, Apache Spark, message queues, ETL" },
  { title: "Cloud and DevOps", items: "AWS (Lambda, EKS, EC2, ECR, CodePipeline, Amplify, CloudFront, Cognito), Google Cloud (Cloud Functions, Compute Engine, Secret Manager), Docker, Kubernetes, Helm, GitHub Actions, Azure DevOps, Jenkins, Prometheus" },
  { title: "Identity and AI", items: "Auth0, AWS Cognito, Kong, Veriff identity verification, ONNX Runtime vision models (SigLIP 2, DINOv2, OWLv2), Claude Code" },
  { title: "Content and growth", items: "Contentful, Sanity, HubSpot CMS, technical SEO, analytics and tag management, i18n, HTML email (HubSpot, Brevo)" },
  { title: "Quality", items: "Code review, unit testing and TDD (JUnit 5, PHPUnit, Pest), observability and logging, Webpack and Vite, code-splitting and tree-shaking, performance work, agile delivery with Jira and ClickUp" },
];
