import { FaLightbulb, FaStar, FaShieldAlt, FaUsers, FaBullseye, FaSyncAlt } from 'react-icons/fa';
import type { IconType } from 'react-icons';

export interface Value {
  icon: IconType;
  title: string;
  description: string;
  color: string;
}

export const values: Value[] = [
  {
    icon: FaLightbulb,
    title: 'Innovation',
    description:
      'We continuously explore new technologies and creative approaches to deliver forward-thinking solutions.',
    color: '#087BFF',
  },
  {
    icon: FaStar,
    title: 'Excellence',
    description:
      'We hold our work to the highest standards — in design, in code, and in every client interaction.',
    color: '#12C8E8',
  },
  {
    icon: FaShieldAlt,
    title: 'Integrity',
    description:
      'We are honest, transparent, and consistent in everything we do — building trust that lasts.',
    color: '#6366F1',
  },
  {
    icon: FaUsers,
    title: 'Collaboration',
    description:
      'We work closely with our clients, treating every project as a true partnership toward shared success.',
    color: '#10B981',
  },
  {
    icon: FaBullseye,
    title: 'Customer Focus',
    description:
      'Your goals are our goals. Every decision we make is guided by what genuinely helps your business grow.',
    color: '#F59E0B',
  },
  {
    icon: FaSyncAlt,
    title: 'Continuous Improvement',
    description:
      'We learn, iterate, and improve constantly — in our solutions and in how we serve our clients.',
    color: '#EC4899',
  },
];
