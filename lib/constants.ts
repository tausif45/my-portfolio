// All static UI copy lives here — section labels, button text, terminal
// scripts, etc. Resume content (name, jobs, projects) stays in lib/data.ts.

export const nav = {
  tabs: [
    { id: "hero", label: "hero.tsx" },
    { id: "skills", label: "package.json" },
    { id: "experience", label: "git-log.sh" },
    { id: "projects", label: "projects/" },
    { id: "contact", label: "contact.ts" },
  ],
};

export const hero = {
  badge: "open to freelance & full-time roles",
  experienceNote: "5+ yrs experience",
  ctaPrimary: "Get in touch",
  ctaSecondary: "View LinkedIn",
  ctaResume: "Download résumé",
  terminalUser: "tausif@portfolio: ~",
  command: "npx create-hire tausif-ahmad --stack react,node,aws --role senior",
  outputLines: [
    { key: "location", label: "location" },
    { key: "stack", label: "stack: react, next.js, node.js, typescript, mfe" },
    { key: "availability", label: "availability: immediate" },
  ],
  outputClosing: "candidate ready for interview. 1 recruiter waiting.",
};

export const sections = {
  skills: {
    eyebrow: "package.json",
    title: "Dependencies",
    subtitle: "Everything installed, nothing deprecated.",
    hint: "hover to inspect",
  },
  experience: {
    eyebrow: "git log --stat",
    title: "Experience",
    subtitle: "Every role, committed in order.",
    headTag: "HEAD",
  },
  projects: {
    eyebrow: "registry.npmjs.org",
    title: "Projects Shipped",
    subtitle: "Published, versioned, and running in production.",
    educationEyebrow: "// education",
  },
  contact: {
    eyebrow: "// contact.ts",
    title: "Let's ship something together.",
    subtitleTemplate: (location: string) =>
      `Available for freelance contracts and full-time senior roles. Based in ${location} — open to remote.`,
    copyrightSuffix: "built with Next.js & Framer Motion",
  },
};

export const cursor = {
  ariaLabel: "Ambient cursor glow, decorative",
};
