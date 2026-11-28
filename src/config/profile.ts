import { Github, Instagram, Linkedin, MessageCircle, type LucideIcon } from "lucide-react";
import { githubUrl, site } from "@/config/site";

export type ProfileLink = { label: string; href: string; Icon: LucideIcon };

// Single source for the social links used by the hero, contact, footer and command menu.
export const profileLinks: ProfileLink[] = [
  { label: "LinkedIn", href: site.linkedin, Icon: Linkedin },
  { label: "Instagram", href: site.instagram, Icon: Instagram },
  { label: "WhatsApp", href: site.whatsapp, Icon: MessageCircle },
  ...(githubUrl ? [{ label: "GitHub", href: githubUrl, Icon: Github }] : []),
];
