import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
}

export interface ContactLink {
  label: string;
  href: string;
  /** Human-readable value shown in the UI (e.g. the email address). */
  display: string;
  icon: LucideIcon;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  coreStack: string[];
  /** Path to a CV in /public (e.g. "/resume.pdf"). Leave empty to hide the button. */
  resumeUrl: string;
  summary: string[];
  quickFacts: QuickFact[];
  focusAreas: string[];
  targetRoles: string[];
  contact: ContactLink[];
  nav: NavItem[];
}

export interface Role {
  title: string;
  period: string;
  highlights: string[];
  tags: string[];
}

export interface Experience {
  company: string;
  location: string;
  workMode: 'On-site' | 'Remote' | 'Hybrid';
  /** Most recent role first. */
  roles: Role[];
}

export interface ProjectLinks {
  /** Public repository URL, e.g. https://github.com/<user>/<repo>. */
  github?: string;
  /** Live demo or write-up URL. */
  demo?: string;
}

export interface Project {
  /** URL segment for the detail page: /projects/<slug>. */
  slug: string;
  title: string;
  /** Short domain label, e.g. "Industrial IoT". */
  category: string;
  summary: string;
  icon: LucideIcon;
  highlights: string[];
  technologies: string[];
  /** Longer write-up shown on the project detail page. */
  overview: string[];
  /** Optional links; any that are empty are simply not rendered. */
  links?: ProjectLinks;
}

export interface SkillGroup {
  category: string;
  icon: LucideIcon;
  items: string[];
}

export interface Achievement {
  title: string;
  description: string;
  icon: LucideIcon;
  meta?: string;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  period: string;
  status?: string;
}
