import type { Project } from "../types";

export const projects: Project[] = [
  {
    "title": "Oxygen X Finance",
    "meta": "Lead Frontend Engineer · 2025–2026 · finance platform, 1M+ users",
    "featured": true,
    "filters": [
      "arch"
    ],
    "problem": "A large finance platform had outgrown its monolithic front end and needed a consistent look across teams.",
    "bullets": [
      "Set up Module Federation: host and remote config, shared dependencies and routing",
      "Migrated the platform from a monolith to independently deployable microfrontends",
      "Built the full design system from brand specifications with the product designers",
      "Built product features and shared components; worked on CI/CD, testing and performance"
    ],
    "stack": [
      "React",
      "TypeScript",
      "Module Federation",
      "Design system",
      "CI/CD"
    ],
    "images": [
      {
        "src": "img/oxygen-1.jpg",
        "alt": "Oxygen X Finance app on Google Play"
      },
      {
        "src": "img/oxygen-2.jpg",
        "alt": "Oxygen X personal loans section"
      },
      {
        "src": "img/oxygen-3.jpg",
        "alt": "Oxygen X Now buy-now-pay-later section"
      }
    ]
  },
  {
    "title": "Brooi",
    "url": "https://brooi.com",
    "meta": "Founding Lead Frontend Developer · 2023–2025 · short-let booking, 30k+ listings",
    "featured": true,
    "filters": [
      "arch",
      "int",
      "cms",
      "mob"
    ],
    "problem": "A growing booking marketplace with a tangled front end, a major payments partnership and a mobile product to ship.",
    "bullets": [
      "Migrated the Vue/Nuxt front end to a domain-driven architecture in three months, splitting a monolithic store into domain-owned modules",
      "Built the integration rails and SDK connector toolkit (sandbox and production) that made Brooi a listing aggregator for Interswitch Quickteller Homes",
      "Built the hospitality mobile app in React Native",
      "Built HTML email templates from scratch and set up campaigns on HubSpot and Brevo"
    ],
    "stack": [
      "Vue.js",
      "Nuxt",
      "Pinia",
      "SDK design",
      "React Native",
      "HubSpot"
    ],
    "images": []
  },
  {
    "title": "Claims Gate UK",
    "url": "https://www.claimsgate.co.uk/marketing/london/",
    "meta": "Senior Frontend Engineer · 2026–present · legal tech",
    "featured": true,
    "filters": [
      "arch"
    ],
    "problem": "Solicitors need dependable tools to file claims and follow them through to resolution.",
    "bullets": [
      "Build the tools solicitors use to file claims and track their progress",
      "Work end to end in one codebase: Vue.js with Pinia, a Next.js server layer and Firebase"
    ],
    "stack": [
      "Vue.js",
      "Pinia",
      "Next.js",
      "Firebase"
    ],
    "images": [
      {
        "src": "img/claimsgate-1.jpg",
        "alt": "Claims Gate homepage"
      },
      {
        "src": "img/claimsgate-2.jpg",
        "alt": "Claims Gate campaign section with London Underground poster"
      },
      {
        "src": "img/claimsgate-3.jpg",
        "alt": "Claims Gate tracking section"
      }
    ]
  },
  {
    "title": "Winona",
    "url": "https://bywinona.com",
    "meta": "Founding engineer at Outliant · women's health platform",
    "featured": true,
    "filters": [
      "arch",
      "int",
      "mob"
    ],
    "problem": "A new health venture needed an MVP fast, then an architecture that could scale with the team.",
    "bullets": [
      "Delivered the MVP as sole engineer, then helped grow the team to about five and became domain lead",
      "Migrated the monolith to microfrontends with Module Federation: a Nuxt SSR shell with React and Vue remotes rendered client and server side",
      "Built against a GraphQL federation gateway over PostgreSQL, Algolia, Redis, MongoDB and third-party APIs behind a circuit breaker",
      "Built the React Native mobile app"
    ],
    "stack": [
      "Nuxt",
      "React",
      "Vue",
      "GraphQL federation",
      "React Native"
    ],
    "images": [
      {
        "src": "img/winona-1.jpg",
        "alt": "Winona homepage hero"
      },
      {
        "src": "img/winona-2.jpg",
        "alt": "Winona how-it-works section"
      },
      {
        "src": "img/winona-3.jpg",
        "alt": "Winona symptoms section"
      }
    ]
  },
  {
    "title": "Outliant",
    "url": "https://outliant.com",
    "meta": "Fullstack Engineer · 2021–2024 · digital agency",
    "featured": false,
    "filters": [
      "cms",
      "arch"
    ],
    "problem": "A digital agency designing and building websites, apps and growth marketing for brands, including its own ventures.",
    "bullets": [
      "Worked on five client and venture projects at once, including Outliant's own website",
      "Led the headless Contentful integration for the engineering workshop",
      "Built all marketing email templates and campaign setup; implemented technical SEO for clients",
      "Built internal tools for clients and for managing Outliant's ventures"
    ],
    "stack": [
      "Contentful",
      "Next.js",
      "Nuxt",
      "SEO",
      "Email"
    ],
    "images": [
      {
        "src": "img/outliant-1.jpg",
        "alt": "Outliant homepage"
      },
      {
        "src": "img/outliant-2.jpg",
        "alt": "Outliant client results, including Winona"
      },
      {
        "src": "img/outliant-3.jpg",
        "alt": "Outliant branding work for Winona"
      }
    ]
  },
  {
    "title": "SelectQuote",
    "url": "https://www.selectquote.com",
    "meta": "Project lead at Outliant · insurance",
    "featured": false,
    "filters": [
      "int",
      "cms"
    ],
    "problem": "A high-traffic insurance site needed cheaper authentication, identity checks and CMS-driven content.",
    "bullets": [
      "Built the React, Redux Toolkit and Next.js front end and services that control headless CMS content",
      "Migrated the authentication service to AWS Cognito to cut cost",
      "Integrated Veriff for user identity verification",
      "Fixed bugs in the Go backend (MongoDB, PostgreSQL, Redis) and implemented technical SEO requirements"
    ],
    "stack": [
      "Next.js",
      "React",
      "Redux Toolkit",
      "AWS Cognito",
      "Veriff",
      "Go"
    ],
    "images": []
  },
  {
    "title": "Dave",
    "url": "https://dave.com",
    "meta": "Project lead at Outliant · consumer fintech",
    "featured": false,
    "filters": [
      "int",
      "mob",
      "cms"
    ],
    "problem": "A financial service app needed web and mobile front ends wired safely to its data layer.",
    "bullets": [
      "Built the Vue.js/Nuxt front end connected to PostgreSQL and serverless functions through a Kong API gateway",
      "Worked on the web and mobile apps in React and React Native",
      "Implemented technical SEO requirements"
    ],
    "stack": [
      "Vue.js",
      "Nuxt",
      "Kong",
      "Serverless",
      "React Native"
    ],
    "images": [
      {
        "src": "img/dave-1.jpg",
        "alt": "Dave homepage hero"
      },
      {
        "src": "img/dave-2.jpg",
        "alt": "Dave ExtraCash section"
      },
      {
        "src": "img/dave-3.jpg",
        "alt": "Dave how to get ExtraCash steps"
      }
    ]
  },
  {
    "title": "Back of House",
    "url": "https://backofhouse.io",
    "meta": "Outliant client",
    "featured": false,
    "filters": [
      "int"
    ],
    "problem": "A platform for users and vendors needed ratings and secure, role-aware sign-in.",
    "bullets": [
      "Built the rating service with TypeGraphQL",
      "Implemented Auth0 authentication and authorisation for users and vendors"
    ],
    "stack": [
      "TypeGraphQL",
      "Node.js",
      "Auth0"
    ],
    "images": [
      {
        "src": "img/boh-1.jpg",
        "alt": "Back of House homepage hero"
      },
      {
        "src": "img/boh-2.jpg",
        "alt": "Back of House vendor marketplace section"
      },
      {
        "src": "img/boh-3.jpg",
        "alt": "Back of House resources and articles"
      }
    ]
  },
  {
    "title": "Blackbird",
    "url": "https://proxify.io",
    "meta": "Proxify · 2023–2025",
    "featured": false,
    "filters": [
      "int",
      "mob"
    ],
    "problem": "Businesses wanted more leads and less manual work in their sales pipeline.",
    "bullets": [
      "Built Blackbird, a product that helps businesses increase leads and automate their lead pipeline",
      "Shipped production React Native features"
    ],
    "stack": [
      "React",
      "TypeScript",
      "React Native"
    ],
    "images": [
      {
        "src": "img/proxify-1.jpg",
        "alt": "Proxify homepage"
      },
      {
        "src": "img/proxify-2.jpg",
        "alt": "The Proxify way section"
      },
      {
        "src": "img/proxify-3.jpg",
        "alt": "Proxify how it works section"
      }
    ]
  },
  {
    "title": "HubSpot funnels",
    "url": "https://nextlinklabs.com",
    "meta": "NextLink Labs (contract) · 2023–2024 · agency",
    "featured": false,
    "filters": [
      "cms"
    ],
    "problem": "Clients needed custom marketing and sales funnels inside HubSpot.",
    "bullets": [
      "Built components, modules and complex UI workflows on HubSpot CMS for clients' marketing and sales funnels"
    ],
    "stack": [
      "HubSpot CMS",
      "JavaScript",
      "HTML",
      "CSS"
    ],
    "images": [
      {
        "src": "img/nextlink-1.jpg",
        "alt": "NextLink Labs homepage"
      },
      {
        "src": "img/nextlink-2.jpg",
        "alt": "NextLink Labs three practices section"
      },
      {
        "src": "img/nextlink-3.jpg",
        "alt": "NextLink Labs case studies section"
      }
    ]
  },
  {
    "title": "Chaka",
    "url": "https://chaka.ng",
    "meta": "Founding Frontend Software Engineer · 2019–2021 · investing",
    "featured": false,
    "filters": [
      "int"
    ],
    "problem": "A new investing platform needed its whole product UI and a way to ship it.",
    "bullets": [
      "Built the product UI in Vue.js and Vuex with Express.js REST endpoints",
      "Owned delivery from development to production on AWS (CloudFront, serverless functions)"
    ],
    "stack": [
      "Vue.js",
      "Vuex",
      "Express.js",
      "AWS"
    ],
    "images": [
      {
        "src": "img/chaka-1.jpg",
        "alt": "Chaka stock trading web app landing page"
      },
      {
        "src": "img/chaka-2.jpg",
        "alt": "Chaka SmartInvest homepage"
      },
      {
        "src": "img/chaka-3.jpg",
        "alt": "Chaka own naira assets section"
      }
    ]
  },
  {
    "title": "VULTe for Polaris Bank",
    "url": "https://www.vulte.ng/",
    "meta": "Contract · 2020 · banking",
    "featured": false,
    "filters": [
      "int"
    ],
    "problem": "The bank's digital product needed a customer web app and an internal back office.",
    "bullets": [
      "Built the VULTe web application and the back-office app Polaris uses to manage internal engagement"
    ],
    "stack": [
      "React",
      "Redux",
      "Webpack",
      "Web Components"
    ],
    "images": [
      {
        "src": "img/vulte-1.jpg",
        "alt": "VULTe homepage hero"
      },
      {
        "src": "img/vulte-2.jpg",
        "alt": "VULTe app screens for airtime and transfers"
      },
      {
        "src": "img/vulte-3.jpg",
        "alt": "VULTe features section"
      }
    ]
  },
  {
    "title": "Quickteller at Interswitch",
    "url": "https://www.quickteller.com",
    "meta": "Software Engineer · 2018–2019 · payments",
    "featured": false,
    "filters": [
      "int"
    ],
    "problem": "A national payments app needed new features and better reliability.",
    "bullets": [
      "Built new features and fixed bugs in a team of 10",
      "Contributed to architecture decisions to improve reliability and reduce latency"
    ],
    "stack": [
      "React",
      "TypeScript",
      "JavaScript"
    ],
    "images": [
      {
        "src": "img/qt-1.jpg",
        "alt": "Quickteller homepage with biller search"
      },
      {
        "src": "img/qt-2.jpg",
        "alt": "Quickteller Buy Airtime and Mobile Data form"
      },
      {
        "src": "img/qt-3.jpg",
        "alt": "Quickteller Send and Receive Money menu"
      }
    ]
  }
];
