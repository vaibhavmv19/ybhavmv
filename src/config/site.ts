// Single source of truth for profile data. Edit here only.
export const site = {
  name: "Vaibhav M.V.",
  title: "Founder & CEO, ZAWDX",
  url: "https://ybhavmv.in",
  description:
    "Vaibhav M.V. is the founder and CEO of ZAWDX — an engineer and AI builder working on AI, software engineering and automation.",
  email: "vaibhavmv2008@gmail.com",
  instagram: "https://www.instagram.com/ybhavmv/",
  linkedin: "https://www.linkedin.com/in/vaibhav-m-v-887a1230b/",
  whatsapp: "https://wa.me/919663671910", // +91 9663671910
  zawdx: "https://www.linkedin.com/company/zawdx-hq",
  keywords: [
    "Vaibhav M.V.",
    "Vaibhav MV",
    "Vaibhav M V",
    "Vaibhav M.V. ZAWDX",
    "Vaibhav MV ZAWDX",
    "Vaibhav M.V. CEO",
    "Vaibhav M.V. founder",
    "ZAWDX CEO",
    "ZAWDX founder",
    "CEO of ZAWDX",
    "Founder and CEO of ZAWDX",
    "who is the CEO of ZAWDX",
    "ZAWDX leadership",
    "ZAWDX India",
    "ybhavmv",
    "ybhavmv.in",
    "AI builder",
    "software engineer",
    "automation",
    "entrepreneur",
  ],
  // Set GITHUB_USERNAME in .env.local / Vercel to enable the GitHub link and activity section.
  githubUsername: process.env.GITHUB_USERNAME ?? "",
};

export const githubUrl = site.githubUsername ? `https://github.com/${site.githubUsername}` : null;

export type Project = {
  name: string;
  tag: string;
  description: string;
  status?: string; // shown only when set
  stack?: string[]; // shown only when set
  links?: { label: string; href: string }[];
};

// Only facts from the brief are filled in. Add status, stack and links when confirmed.
export const projects: Project[] = [
  {
    name: "ZAWDX",
    tag: "Primary venture",
    description: "The venture I am building as a founder.",
    status: "Building",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/zawdx-hq" }],
  },
];

export const tech = ["Python", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Git", "AI/LLM APIs"];

// "Now" ledger. Update the values whenever your focus shifts.
export const now = [
  { label: "Building", value: "ZAWDX", detail: "The venture I am building as a founder." },
  { label: "Exploring", value: "AI & automation", detail: "Agents, LLM tooling and workflows that remove busywork." },
  { label: "Based in", value: "India", detail: "Working with people across time zones." },
  { label: "Reachable", value: "Email", detail: "The fastest way to start a conversation." },
];

export type FocusArea = { title: string; description: string; tags: string[] };

export const focusAreas: FocusArea[] = [
  {
    title: "AI systems",
    description: "Working with LLMs and automation to turn repetitive work into software that runs without me.",
    tags: ["AI/LLM APIs", "Python", "Automation"],
  },
  {
    title: "Product engineering",
    description: "Designing and shipping end-to-end products with clean interfaces and small, fast releases.",
    tags: ["Next.js", "TypeScript", "React"],
  },
  {
    title: "Founder craft",
    description: "Turning ideas into ventures: product direction, iteration, and the discipline to keep shipping.",
    tags: ["ZAWDX", "Strategy", "Shipping"],
  },
];

// Short, editable statements. Replace these with your own rules when you have them.
export const principles = [
  { title: "Ship small.", body: "The fastest way to learn is to put something real in front of people. Small releases compound." },
  { title: "Automate the repeat.", body: "If a task happens twice, it becomes a script. Leverage is built in the boring parts." },
  { title: "Taste is the multiplier.", body: "Tools are commodities. Knowing what to build, and what to leave out, is the work." },
];
