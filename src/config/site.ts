// Single source of truth for profile data. Edit here only.
export const site = {
  name: "Vaibhav M.V.",
  title: "Founder · Engineer · AI Builder",
  url: "https://ybhavmv.in",
  description:
    "Vaibhav M.V. is a founder, engineer and AI builder working on ZAWDX.",
  email: "vaibhavmv2008@gmail.com",
  instagram: "https://www.instagram.com/ybhavmv/",
  linkedin: "https://www.linkedin.com/in/vaibhav-m-v-887a1230b/",
  whatsapp: "https://wa.me/919663671910", // +91 9663671910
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
  { name: "ZAWDX", tag: "Primary venture", description: "The venture I am building as a founder." },
];

export const tech = ["Python", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Git", "AI/LLM APIs"];
