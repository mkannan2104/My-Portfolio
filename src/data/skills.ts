import {
  Activity,
  BrainCircuit,
  Code2,
  Container,
  Cpu,
  Database,
  Network,
  RadioTower,
  Server,
} from 'lucide-react';

import type { SkillGroup } from '@/types';

export const skills: SkillGroup[] = [
  { category: 'Languages', icon: Code2, items: ['TypeScript', 'JavaScript', 'Python'] },
  {
    category: 'Backend',
    icon: Server,
    items: ['Node.js', 'NestJS', 'Express.js', 'REST API Development'],
  },
  { category: 'Databases', icon: Database, items: ['MongoDB', 'PostgreSQL', 'Redis'] },
  {
    category: 'Messaging & Events',
    icon: RadioTower,
    items: ['RabbitMQ', 'NATS JetStream', 'Kafka'],
  },
  { category: 'Communication', icon: Network, items: ['REST', 'WebSockets', 'gRPC'] },
  {
    category: 'Infrastructure',
    icon: Container,
    items: ['Docker', 'Linux', 'Nginx', 'AWS', 'Git'],
  },
  { category: 'Monitoring', icon: Activity, items: ['Prometheus', 'Grafana', 'OpenTelemetry'] },
  {
    category: 'Industrial Integration',
    icon: Cpu,
    items: ['Modbus', 'OPC UA', 'EtherNet/IP', 'PLC Communication'],
  },
  {
    category: 'AI & Computer Vision',
    icon: BrainCircuit,
    items: ['Python', 'YOLO', 'OpenCV', 'PyTorch'],
  },
];
