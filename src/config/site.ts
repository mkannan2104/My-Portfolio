import { BriefcaseBusiness, GitBranch, Mail, Phone } from 'lucide-react';

import type { SiteConfig } from '@/types';

/**
 * Single source of truth for personal details.
 * Contact details below are live — keep them current.
 */
export const siteConfig: SiteConfig = {
  name: 'Mugesh Kannan',
  role: 'Backend Engineer',
  tagline:
    'I build backend services and scalable APIs for SaaS products and industrial IoT systems.',
  location: 'Tamil Nadu, India',
  availability: 'Open to backend roles',
  coreStack: ['Node.js', 'TypeScript', 'NestJS'],
  resumeUrl: '',
  summary: [
    'I am a backend engineer with nearly four years of experience across software development, SaaS applications and enterprise software. My day-to-day work centres on building backend services and APIs with Node.js, TypeScript and NestJS.',
    'Currently at SolutionChamps, I work on industrial IoT and SCADA backends: integrating devices over Modbus, OPC UA and EtherNet/IP, and wiring alert-driven workflows into PLC communication.',
    'I am most interested in backend architecture, distributed systems and event-driven design — building production-grade services that stay reliable under real-world load.',
  ],
  quickFacts: [
    { label: 'Experience', value: '~4 years' },
    { label: 'Based in', value: 'Tamil Nadu, IN' },
    { label: 'Focus', value: 'Backend · Distributed' },
    { label: 'Currently', value: 'SolutionChamps' },
  ],
  focusAreas: [
    'Backend architecture & system design',
    'Distributed systems & event-driven architecture',
    'Microservices & API design',
    'MCP integrations & AI-powered developer workflows',
  ],
  targetRoles: [
    'Backend Engineer',
    'Node.js Developer',
    'NestJS Developer',
    'Software Engineer — Backend',
  ],
  contact: [
    {
      label: 'Email',
      href: 'mailto:mkannan2104@gmail.com',
      display: 'mkannan2104@gmail.com',
      icon: Mail,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mugesh-kannan-057b57239/',
      display: 'in/mugesh-kannan',
      icon: BriefcaseBusiness,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/mkannan2104',
      display: 'mkannan2104',
      icon: GitBranch,
    },
    {
      label: 'Phone',
      href: 'tel:+919489317508',
      display: '+91 94893 17508',
      icon: Phone,
    },
  ],
  nav: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
};
