import { FaSearch, FaLightbulb, FaPaintBrush, FaCode, FaRocket, FaHandshake } from 'react-icons/fa';
import type { IconType } from 'react-icons';

export interface ProcessStep {
  step: number;
  icon: IconType;
  title: string;
  description: string;
  color: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    icon: FaSearch,
    title: 'Discovery',
    description:
      'We take time to understand your business, goals, challenges, and vision before proposing any solution.',
    color: '#087BFF',
  },
  {
    step: 2,
    icon: FaLightbulb,
    title: 'Strategy',
    description:
      'We identify the right digital solution for your specific needs and define a clear roadmap for delivery.',
    color: '#12C8E8',
  },
  {
    step: 3,
    icon: FaPaintBrush,
    title: 'Design',
    description:
      'We create professional designs and user-friendly interfaces that align with your brand and delight your users.',
    color: '#6366F1',
  },
  {
    step: 4,
    icon: FaCode,
    title: 'Development',
    description:
      'We build, integrate, and rigorously test the solution using modern technologies and best practices.',
    color: '#10B981',
  },
  {
    step: 5,
    icon: FaRocket,
    title: 'Launch',
    description:
      'We deploy the project, perform final testing, and prepare it for real-world use by your team and customers.',
    color: '#F59E0B',
  },
  {
    step: 6,
    icon: FaHandshake,
    title: 'Support',
    description:
      'We provide ongoing maintenance, user training, and continuous improvement to keep your solution evolving.',
    color: '#EC4899',
  },
];
