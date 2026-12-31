/** Dates are "YYYY-MM"; end is null for the current role. */
export type Role = { title: string; start: string; end: string | null; highlights: string[] };

export const roles: Role[] = [
  {
    title: "Principal Software Engineer",
    start: "2026-10",
    end: null,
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
    highlights: [
      "Led frontend engineering, designed reusable UI components, integrated APIs, mentored engineers and reviewed code.",
      "Automated CI/CD and streamlined delivery across environments.",
    ],
  },
  {
    title: "Associate Software Engineer",
    start: "2021-08",
    end: "2023-04",
    highlights: [
      "Built Next.js e-commerce applications, focusing on server-side rendering, SEO, UX and API integration.",
    ],
  },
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
