// Every section has its own URL. Nav, palette, footer and sitemap read from here.
export type SectionMeta = {
  href: string;
  label: string;
  title: string;
  number: string;
  blurb: string;
  description: string;
  nav?: boolean;
};

export const sections: SectionMeta[] = [
  {
    href: "/about",
    label: "About",
    title: "About",
    number: "01",
    blurb: "Founder, engineer, builder.",
    description:
      "Vaibhav M.V. is the founder and CEO of ZAWDX — an engineer and AI builder working on AI, software, automation and entrepreneurship.",
    nav: true,
  },
  {
    href: "/now",
    label: "Now",
    title: "Now",
    number: "02",
    blurb: "What has my attention.",
    description: "A snapshot of what currently has my attention: what I am building, exploring and learning.",
  },
  {
    href: "/focus",
    label: "Focus",
    title: "Focus",
    number: "03",
    blurb: "The threads I follow.",
    description: "Three threads run through most of what I build: AI systems, product engineering and founder craft.",
    nav: true,
  },
  {
    href: "/lab",
    label: "Lab",
    title: "Engineering lab",
    number: "04",
    blurb: "Small things, built to understand.",
    description: "Experiments in algorithms, interfaces and automation. The current one is a live Dijkstra pathfinder.",
    nav: true,
  },
  {
    href: "/projects",
    label: "Projects",
    title: "Projects",
    number: "05",
    blurb: "What I am building.",
    description: "The ventures and products I am building, with the context behind each one.",
    nav: true,
  },
  {
    href: "/news",
    label: "News",
    title: "Build notes",
    number: "06",
    blurb: "Updates from the build.",
    description: "Project updates, shipped work and notes from the build. Newest first.",
    nav: true,
  },
  {
    href: "/technology",
    label: "Technology",
    title: "Technology",
    number: "07",
    blurb: "The tools I reach for.",
    description: "The languages, frameworks and tools I use to turn ideas into working software.",
  },
  {
    href: "/principles",
    label: "Principles",
    title: "Principles",
    number: "08",
    blurb: "Rules I keep coming back to.",
    description: "Three rules I keep coming back to when deciding what to build and how to build it.",
    nav: true,
  },
  {
    href: "/contact",
    label: "Contact",
    title: "Contact",
    number: "09",
    blurb: "Start a conversation.",
    description: "Have a project, collaboration or opportunity in mind? The quickest way to reach me is email.",
    nav: true,
  },
];

export const navLinks = sections.filter((section) => section.nav).map(({ href, label }) => ({ href, label }));

// The mobile header stays short: four destinations are enough above the fold.
export const mobileNavLinks = navLinks.filter(({ href }) =>
  ["/about", "/projects", "/news", "/contact"].includes(href),
);

export function getSection(href: string) {
  return sections.find((section) => section.href === href);
}

export function getNextSection(href: string) {
  const index = sections.findIndex((section) => section.href === href);
  return index === -1 ? sections[0] : sections[(index + 1) % sections.length];
}
