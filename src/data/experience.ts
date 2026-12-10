import type { Experience } from '@/types';

export const experience: Experience[] = [
  {
    company: 'SolutionChamps',
    location: 'Coimbatore, Tamil Nadu',
    workMode: 'On-site',
    roles: [
      {
        title: 'Software Developer',
        period: 'May 2026 — Present',
        highlights: [
          'Develop and maintain backend services, API integrations and application workflows for industrial IoT and SCADA applications.',
          'Integrate devices over industrial protocols including Modbus, OPC UA and EtherNet/IP.',
          'Implement and test PLC tag read/write workflows through simulation, and connect alert-driven automation to PLC communication.',
          'Work across messaging, real-time communication and monitoring components in backend services.',
        ],
        tags: ['Node.js', 'TypeScript', 'Modbus', 'OPC UA', 'EtherNet/IP', 'PLC', 'SCADA'],
      },
    ],
  },
  {
    company: 'Inboxist',
    location: 'Chennai, Tamil Nadu',
    workMode: 'Remote',
    roles: [
      {
        title: 'Associate Software Developer',
        period: 'Sep 2025 — Apr 2026',
        highlights: [
          'Contributed to SaaS application development, backend integration and cloud-based software solutions.',
          'Collaborated with the team on product development and implementation tasks.',
        ],
        tags: ['SaaS', 'Backend Integration', 'Cloud'],
      },
    ],
  },
  {
    company: 'BlueOshan',
    location: 'Chennai, Tamil Nadu',
    workMode: 'On-site',
    roles: [
      {
        title: 'Junior Software Developer',
        period: 'Aug 2023 — Aug 2025',
        highlights: [
          'Contributed to software product development and application implementation.',
          'Built JavaScript-based applications and gained practical experience with AWS cloud environments.',
        ],
        tags: ['JavaScript', 'AWS'],
      },
      {
        title: 'Internship Trainee',
        period: 'Jan 2023 — Jul 2023',
        highlights: [
          'Participated in software development and practical engineering activities, building a foundation in JavaScript and UI development.',
        ],
        tags: ['JavaScript', 'UI Development'],
      },
    ],
  },
];
