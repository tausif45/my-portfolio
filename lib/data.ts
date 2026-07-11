export const profile = {
  name: "Md Tausif Ahmad",
  role: "Senior Full Stack Developer",
  location: "Noida, India",
  email: "tausif.dev45@gmail.com",
  phone: "+91 8083304545",
  linkedin: "linkedin.com/in/tausif-dev",
  linkedinUrl: "https://linkedin.com/in/tausif-dev",
  resumeUrl: "/resume.pdf",
  avatarUrl: "/tausif.png",
  summary:
    "Performance-driven Senior Full Stack Developer with 5+ years of experience building scalable, high-quality web applications. Expert in React, Next.js, Node.js, TypeScript, and Micro-Frontend (MFE) architecture. Builds end-to-end solutions — from performant, accessible frontends to robust RESTful and GraphQL APIs — while leading Agile deliveries that improve UX and code maintainability.",
};

export type SkillGroup = {
  scope: string;
  version: string;
  packages: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    scope: "@frontend",
    version: "5.2.0",
    packages: [
      "react",
      "next.js",
      "typescript",
      "javascript-es6+",
      "html5",
      "css3",
      "tailwindcss",
      "material-ui",
      "bootstrap",
    ],
  },
  {
    scope: "@backend",
    version: "4.8.1",
    packages: [
      "node.js",
      "nestjs",
      "express.js",
      "rest-apis",
      "graphql",
      "jwt",
      "socket.io",
    ],
  },
  {
    scope: "@state-data",
    version: "3.5.0",
    packages: [
      "redux",
      "context-api",
      "tanstack-query",
      "zustand",
      "mongodb",
      "firebase",
      "ajax",
      "json",
    ],
  },
  {
    scope: "@quality-testing",
    version: "2.1.0",
    packages: [
      "jest",
      "react-testing-library",
      "playwright",
      "cypress",
      "core-web-vitals",
      "lighthouse",
      "wcag-aria-audits",
    ],
  },
  {
    scope: "@design-systems",
    version: "1.4.0",
    packages: ["storybook", "design-tokens", "figma", "component-libraries"],
  },
  {
    scope: "@tooling",
    version: "2.9.3",
    packages: ["webpack", "babel", "npm", "git", "github", "bitbucket"],
  },
  {
    scope: "@cloud-devops",
    version: "3.2.0",
    packages: [
      "aws-ec2",
      "aws-s3",
      "aws-cloudfront",
      "elastic-beanstalk",
      "ci-cd",
      "github-actions",
      "docker",
      "docker-compose",
      "linux-cli",
    ],
  },
  {
    scope: "@architecture",
    version: "4.1.0",
    packages: [
      "micro-frontends",
      "stencil.js",
      "system-design",
      "architecture-decisions",
      "agile-scrum",
      "seo",
    ],
  },
];

export type Experience = {
  hash: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  additions: string[];
};

export const experience: Experience[] = [
  {
    hash: "f3a9c1e",
    role: "Senior Software Engineer",
    company: "Magic EdTech",
    location: "Noida, India",
    period: "Apr 2025 — Present",
    current: true,
    additions: [
      "Spearheaded React frontend development within a Micro-Frontend (MFE) architecture, improving modularity and scalability across product teams.",
      "Designed and published reusable UI components using StencilJS via npm, cutting cross-team dev time by 30%.",
      "Optimized routing with React Router / Memory Router for seamless navigation in embedded MFE environments.",
      "Integrated backend REST APIs, collaborating on contract design and data shape with backend teams.",
      "Deployed builds to AWS S3 + CloudFront, improving global asset delivery and load times.",
      "Mentored junior developers through code reviews and Agile sprint deliveries.",
    ],
  },
  {
    hash: "7b21d4a",
    role: "Senior Software Engineer",
    company: "Java R&D Pvt",
    location: "Bhopal, India",
    period: "Jun 2023 — Apr 2025",
    additions: [
      "Delivered end-to-end features as a full stack engineer: React frontend, Node.js/NestJS backend.",
      "Built and maintained RESTful APIs with JWT auth and role-based access control.",
      "Designed reusable component libraries with Material UI, Redux, and Context API.",
      "Wrote unit/integration tests with Jest and RTL — coverage +25%, production bugs down.",
      "Built the Hirecoder AI App end-to-end: real-time Firebase notifications, CometChat, Node.js services.",
      "Deployed Node.js services on AWS Elastic Beanstalk, static builds on S3, GitHub Actions CI/CD.",
    ],
  },
  {
    hash: "1e6f8c0",
    role: "Software Engineer",
    company: "Kfaqs Infotech Pvt",
    location: "Noida, India",
    period: "Jun 2021 — May 2023",
    additions: [
      "Built a responsive, high-traffic e-commerce platform from scratch with React, Next.js, Tailwind CSS.",
      "Implemented SSR/SSG with Next.js + GraphQL — SEO rankings up, page load +40% faster.",
      "Developed complex flows for listing, cart, checkout with Algolia facets and address autocomplete.",
      "Shaped GraphQL APIs with backend teams, reducing over-fetching on key pages.",
      "Managed Next.js deployments on AWS EC2 with CloudFront CDN caching for production stability.",
    ],
  },
];

export type Project = {
  name: string;
  version: string;
  description: string;
  stack: string[];
  weekly: string;
};

export const projects: Project[] = [
  {
    name: "magicbox",
    version: "2.4.0",
    description:
      "Enterprise EdTech platform built with React and MFE architecture. Authored the shared StencilJS web-component library consumed across multiple product teams.",
    stack: ["React", "StencilJS", "Micro-Frontends"],
    weekly: "enterprise",
  },
  {
    name: "surpriseking-app",
    version: "1.8.2",
    description:
      "Full stack event management system — React/Next.js frontend with real-time Socket.IO chat and a NestJS backend for history tracking and notifications.",
    stack: ["Next.js", "Socket.IO", "NestJS"],
    weekly: "real-time",
  },
  {
    name: "hirecoder-ai",
    version: "3.1.0",
    description:
      "Full stack AI-powered hiring platform with a React frontend and Node.js backend, featuring real-time Firebase notifications and CometChat integration.",
    stack: ["React", "Node.js", "Firebase", "CometChat"],
    weekly: "ai-driven",
  },
  {
    name: "beanz-coffee",
    version: "1.2.5",
    description:
      "High-traffic Next.js e-commerce app with a React component-driven UI, Algolia facet filters, and GraphQL API integration.",
    stack: ["Next.js", "GraphQL", "Algolia"],
    weekly: "e-commerce",
  },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  school: "Galgotias College of Engineering and Technology, Greater Noida",
  period: "2016 — 2020",
};
