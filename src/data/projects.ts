export type ProjectCategory =
  | 'All'
  | 'Business Websites'
  | 'E-commerce'
  | 'Web Applications'
  | 'Management Systems'
  | 'UI/UX Design';

export interface Project {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  technologies: string[];
  image: string;
  isDemo: boolean;
  accentColor: string;
}

export const projects: Project[] = [
  {
    id: 'safari-lodge',
    name: 'Safari Lodge Rwanda',
    category: 'Business Websites',
    description:
      'A premium hotel and tourism website with online booking integration, photo galleries, and multilingual support.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    image: '',
    isDemo: true,
    accentColor: '#087BFF',
  },
  {
    id: 'restaurant-platform',
    name: 'Restaurant Digital Platform',
    category: 'E-commerce',
    description:
      'A digital restaurant platform with QR menus, online orders, and table reservation management.',
    technologies: ['React', 'Firebase', 'Tailwind CSS'],
    image: '',
    isDemo: true,
    accentColor: '#12C8E8',
  },
  {
    id: 'inventory-system',
    name: 'Retail Inventory System',
    category: 'Management Systems',
    description:
      'A comprehensive inventory and sales management dashboard for a multi-branch retail business.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'REST API'],
    image: '',
    isDemo: true,
    accentColor: '#6366F1',
  },
  {
    id: 'school-portal',
    name: 'School Management Portal',
    category: 'Web Applications',
    description:
      'A complete school management solution covering student records, attendance, grades, and parent communication.',
    technologies: ['React', 'TypeScript', 'Express', 'MySQL'],
    image: '',
    isDemo: true,
    accentColor: '#10B981',
  },
  {
    id: 'brand-identity',
    name: 'Brand Identity — Tech Startup',
    category: 'UI/UX Design',
    description:
      'Complete brand identity design including logo, color system, typography, and digital asset kit for a tech startup.',
    technologies: ['Figma', 'Adobe Illustrator', 'Brand Design'],
    image: '',
    isDemo: true,
    accentColor: '#F59E0B',
  },
  {
    id: 'ecommerce-store',
    name: 'E-Commerce Store',
    category: 'E-commerce',
    description:
      'A modern e-commerce platform with product management, shopping cart, payment integration, and order tracking.',
    technologies: ['React', 'Next.js', 'Stripe', 'MongoDB'],
    image: '',
    isDemo: true,
    accentColor: '#EC4899',
  },
];

export const categories: ProjectCategory[] = [
  'All',
  'Business Websites',
  'E-commerce',
  'Web Applications',
  'Management Systems',
  'UI/UX Design',
];
