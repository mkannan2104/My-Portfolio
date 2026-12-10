import { Cpu, GraduationCap, ScanEye, TrendingUp } from 'lucide-react';

import type { Achievement } from '@/types';

/**
 * Drawn from the CV. Swap in quantified wins (latency cut, throughput,
 * uptime, users served, certifications) as they become available.
 */
export const achievements: Achievement[] = [
  {
    title: 'Intern to full-time developer',
    description:
      'Moved from Internship Trainee to Junior Software Developer at BlueOshan and stayed on for two years of product development.',
    icon: TrendingUp,
    meta: 'BlueOshan · 2023',
  },
  {
    title: 'Industrial protocol integration',
    description:
      'Hands-on integration work with Modbus, OPC UA and EtherNet/IP, including PLC tag read/write workflows validated through simulation.',
    icon: Cpu,
    meta: 'SolutionChamps · 2026',
  },
  {
    title: 'Computer-vision intrusion detection',
    description:
      'Worked on a YOLO-based human intrusion detection solution processing live RTSP camera streams.',
    icon: ScanEye,
    meta: 'Python · YOLO · OpenCV',
  },
  {
    title: 'MBA in Artificial Intelligence',
    description:
      'Pursuing an MBA specialising in AI at SRMIST alongside full-time engineering work.',
    icon: GraduationCap,
    meta: 'SRMIST · 2025 — 2027',
  },
];
