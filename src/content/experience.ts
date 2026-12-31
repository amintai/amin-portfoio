/** Dates are "YYYY-MM"; end is null for the current role. */
export type Role = {
  title: string;
  start: string;
  end: string | null;
  /** What the job was, in a sentence or two. */
  description: string;
  highlights: string[];
  tools: string[];
};

export const roles: Role[] = [
  {
    title: "Principal Software Engineer",
    start: "2026-10",
    end: null,
    description:
      "I guide architecture and technical direction for our products, from the first design through to production, and stay close to the code while doing it.",
    tools: ["Next.js", "Java and Spring Boot (architecture)", "PostgreSQL and PostGIS", "Redis", "Google Cloud Run", "Google Earth Engine"],
    highlights: [
      "Drive architecture, technical direction and delivery across frontend, backend, data, AI and infrastructure.",
      "Led consolidation of geospatial assessment workloads into a queue-driven architecture with quota controls, bounded batches, retries and stale-job recovery.",
      "Guide architecture reviews and production readiness, balancing scalability, operational cost and product priorities.",
    ],
  },
  {
    title: "Technical Lead",
    start: "2025-04",
    end: "2026-10",
    description:
      "I moved from leading frontend work to leading across whole products: one designed from scratch, and one already in use that needed modernizing.",
    tools: ["Angular", "React", "Node.js", "TypeScript", "MySQL", "PostgreSQL", "Google Cloud", "AWS"],
    highlights: [
      "Defined greenfield MVP architecture, evaluated technology trade-offs and aligned product, design and engineering teams.",
      "Modernized enterprise regulatory workflows through framework upgrades, asynchronous email processing, deployment automation and improved observability on GCP.",
      "Contributed to video and business-estimation products and introduced structured AI-assisted delivery practices.",
    ],
  },
  {
    title: "Software Engineer L2",
    start: "2023-04",
    end: "2025-04",
    description:
      "I led frontend engineering and helped other engineers grow, while taking on more of how software gets built and released.",
    tools: ["React", "Ant Design", "Django", "PostgreSQL", "AWS", "CI/CD"],
    highlights: [
      "Led frontend engineering, designed reusable UI components, integrated APIs, mentored engineers and reviewed code.",
      "Automated CI/CD and streamlined delivery across environments.",
      "Worked on frontend performance with lazy loading, memoization and code splitting.",
      "Built manufacturing workflows for a diamond-industry ERP, including RFID, barcode and video monitoring integrations.",
      "Mentored React interns with hands-on guidance and ran knowledge-sharing sessions for the team.",
      "Improved Git workflows so people could work together with fewer merge conflicts.",
    ],
  },
  {
    title: "Associate Software Engineer",
    start: "2021-08",
    end: "2023-04",
    description:
      "My first full-time engineering role: building web interfaces, mostly for e-commerce, alongside product owners, designers and backend teams.",
    tools: ["React", "Next.js", "Redux", "Tailwind CSS", "Express", "MySQL"],
    highlights: [
      "Built Next.js e-commerce applications, focusing on server-side rendering, SEO, UX and API integration.",
      "Built reusable interface components for an online pharmacy and connected them to REST APIs and payment gateways.",
      "Worked on accessibility and Core Web Vitals across the storefront.",
      "Took part in code reviews and release work, including debugging production issues.",
    ],
  },
];

export const skills: { area: string; items: string }[] = [
  {
    area: "Architecture and engineering",
    items: "System design, API design, asynchronous processing, observability, performance, CI/CD, technical leadership",
  },
  { area: "Languages", items: "TypeScript, JavaScript, SQL, HTML and CSS. Java and Spring Boot for architecture and team delivery" },
  { area: "Frontend", items: "React, Next.js, Angular, React Native, Redux, Tailwind CSS" },
  { area: "Backend and data", items: "Node.js, Express, PostgreSQL, PostGIS, MySQL, MongoDB, Redis, Supabase" },
  { area: "Cloud and delivery", items: "Google Cloud, AWS, Cloud Run, Cloud Tasks, Docker, Terraform, GitHub Actions" },
];

export const education = {
  school: "Babaria Institute of Technology, Vadodara",
  degree: "B.E. in Computer Science and Engineering",
  start: "2017-08",
  end: "2021-06",
  cgpa: "9.3/10",
};

export const awards: { name: string; detail: string }[] = [
  {
    name: "Best Performing Employee, Apr–Jun 2025",
    detail: "Recognized for outstanding contribution during the quarter.",
  },
  {
    name: "Learner Mindset Award",
    detail: "Recognized for adaptability, ownership and continuous learning.",
  },
];
