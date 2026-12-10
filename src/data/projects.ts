import { Factory, ScanEye, Workflow } from 'lucide-react';

import type { Project } from '@/types';

/**
 * Add a project's repository under `links.github` (and an optional `links.demo`).
 * Empty or missing links are hidden, so private/work projects can omit them.
 */

export const projects: Project[] = [
  {
    slug: 'industrial-iot-scada-backend',
    title: 'Industrial IoT & SCADA Backend',
    category: 'Industrial IoT',
    summary: 'Backend services for industrial monitoring and device communication.',
    icon: Factory,
    highlights: [
      'Contributed to protocol-based integrations and device data-collection workflows.',
      'Worked with real-time monitoring and alert-processing components.',
    ],
    technologies: [
      'Node.js',
      'TypeScript',
      'MongoDB',
      'Redis',
      'RabbitMQ',
      'Docker',
      'Industrial Protocols',
    ],
    overview: [
      'Backend services for an industrial monitoring platform that collects data from field devices and makes it available for real-time monitoring and alerting.',
      'My work focused on protocol-based device integrations, device data-collection workflows and the alert-processing components that react to incoming readings. The services are written in Node.js and TypeScript, with MongoDB and Redis for data, RabbitMQ for asynchronous messaging, and Docker-based environments.',
    ],
    links: { github: 'https://github.com/mkannan2104/Industrial-IoT-SCADA-Backend' },
  },
  {
    slug: 'alert-driven-plc-automation',
    title: 'Alert-Driven PLC Automation',
    category: 'Industrial Automation',
    summary: 'Connecting backend alert workflows to programmable logic controllers.',
    icon: Workflow,
    highlights: [
      'Implemented and tested PLC tag read/write operations through simulation.',
      'Explored OPC UA and EtherNet/IP integration for industrial automation.',
    ],
    technologies: ['Node.js', 'Python', 'OPC UA', 'EtherNet/IP', 'PLC'],
    overview: [
      'This project connects backend alert workflows to programmable logic controllers (PLCs), so that an alert raised in software can drive a read or write on a PLC tag.',
      'PLC tag read/write operations were implemented and tested against simulated controllers. The project also explores OPC UA and EtherNet/IP as integration paths for industrial automation, using Node.js and Python.',
    ],
    links: { github: 'https://github.com/mkannan2104/Alert-Driven-PLC-Automation' },
  },
  {
    slug: 'ai-human-intrusion-detection',
    title: 'AI-Based Human Intrusion Detection',
    category: 'Computer Vision',
    summary: 'Computer-vision pipeline for detecting human intrusion on live camera feeds.',
    icon: ScanEye,
    highlights: [
      'Explored YOLO-based object detection and live camera-stream processing.',
      'Worked with RTSP camera integration and intrusion-monitoring workflows.',
    ],
    technologies: ['Python', 'YOLO', 'OpenCV', 'PyTorch', 'RTSP'],
    overview: [
      'A computer-vision solution for detecting human intrusion in monitored areas from live camera feeds.',
      'Camera streams are ingested over RTSP and processed with YOLO-based object detection to identify people, feeding into intrusion-monitoring workflows. The pipeline is built in Python with OpenCV and PyTorch.',
    ],
    links: { github: 'https://github.com/mkannan2104/AI-Based-Human-Intrusion-Detection' },
  },
];

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
