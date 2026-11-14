import {
  FaGlobe,
  FaCode,
  FaPalette,
  FaBolt,
  FaChartLine,
  FaShieldAlt,
} from 'react-icons/fa';
import type { IconType } from 'react-icons';

export interface Service {
  id: string;
  icon: IconType;
  title: string;
  description: string;
  features: string[];
  benefits: string[];
  color: string;
}

export const services: Service[] = [
  {
    id: 'web-development',
    icon: FaGlobe,
    title: 'Web Development',
    description:
      'We create modern, responsive, and high-performing websites that strengthen your online presence and help customers connect with your business.',
    features: [
      'Business & corporate websites',
      'Hotel and tourism websites',
      'Restaurant websites',
      'E-commerce websites',
      'Portfolio websites',
      'Website redesign',
    ],
    benefits: [
      'Stronger online presence',
      'More customer inquiries',
      'Professional brand image',
      'Mobile-first experience',
    ],
    color: 'from-blue-500 to-cyan-400',
  },
  {
    id: 'software-development',
    icon: FaCode,
    title: 'Software Development',
    description:
      'We build custom software applications designed around your business processes and operational needs.',
    features: [
      'Inventory management systems',
      'Restaurant management systems',
      'School management systems',
      'Customer management systems',
      'Business dashboards',
      'Custom web applications',
    ],
    benefits: [
      'Streamlined operations',
      'Reduced manual errors',
      'Real-time business insights',
      'Scalable architecture',
    ],
    color: 'from-indigo-500 to-blue-500',
  },
  {
    id: 'ui-ux-design',
    icon: FaPalette,
    title: 'UI/UX & Graphic Design',
    description:
      'We craft beautiful, intuitive digital experiences that delight users and reflect the quality of your brand.',
    features: [
      'UI/UX design & prototypes',
      'User research',
      'Logo design',
      'Brand identity',
      'Digital graphics',
      'Design systems',
    ],
    benefits: [
      'Higher user engagement',
      'Consistent brand identity',
      'Professional visual presence',
      'Improved conversion rates',
    ],
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'business-automation',
    icon: FaBolt,
    title: 'Business Automation',
    description:
      'We help businesses reduce repetitive work and improve productivity through practical, smart automation.',
    features: [
      'Workflow automation',
      'Booking automation',
      'Order management',
      'Automated notifications',
      'Business process improvement',
      'Integration services',
    ],
    benefits: [
      'Save time and reduce errors',
      'Faster customer response',
      'Lower operational costs',
      'More time for growth',
    ],
    color: 'from-yellow-500 to-orange-500',
  },
  {
    id: 'digital-marketing',
    icon: FaChartLine,
    title: 'Digital Marketing',
    description:
      'We help businesses grow their online visibility, attract more customers, and build a strong digital presence.',
    features: [
      'Search engine optimization (SEO)',
      'Google Business Profile setup',
      'Social media management',
      'Digital marketing strategy',
      'Website performance analytics',
      'Content strategy',
    ],
    benefits: [
      'More website traffic',
      'Better search rankings',
      'Increased brand awareness',
      'Qualified lead generation',
    ],
    color: 'from-green-500 to-teal-500',
  },
  {
    id: 'maintenance-support',
    icon: FaShieldAlt,
    title: 'Maintenance & IT Support',
    description:
      'We keep your digital solutions running securely and smoothly with professional ongoing support.',
    features: [
      'Website updates & improvements',
      'Hosting & domain management',
      'Security updates & monitoring',
      'Website backups',
      'Technical support',
      'User training',
    ],
    benefits: [
      'Peace of mind',
      'Always up-to-date security',
      'Minimal downtime',
      'Expert on-demand support',
    ],
    color: 'from-cyan-500 to-blue-600',
  },
];
