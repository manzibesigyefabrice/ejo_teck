export interface TeamMember {
  id: string;
  name: string;
  role: string;
  responsibilities: string[];
  initials: string;
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
}

export const team: TeamMember[] = [
  {
    id: 'manzi-fabrice',
    name: 'Manzi Fabrice',
    role: 'Founder & Technical Lead',
    responsibilities: [
      'Technical leadership',
      'Software development',
      'System architecture',
      'Development standards',
      'Technical quality assurance',
    ],
    initials: 'MF',
    accentColor: '#087BFF',
    gradientFrom: '#087BFF',
    gradientTo: '#12C8E8',
  },
  {
    id: 'christian',
    name: 'Christian',
    role: 'UI/UX & Brand Designer',
    responsibilities: [
      'User interface design',
      'User experience',
      'Brand identity',
      'Graphic design',
      'Visual communication',
    ],
    initials: 'CH',
    accentColor: '#6366F1',
    gradientFrom: '#6366F1',
    gradientTo: '#8B5CF6',
  },
  {
    id: 'jay-p',
    name: 'Jay P',
    role: 'Business Development & Marketing',
    responsibilities: [
      'Client acquisition',
      'Business research',
      'Sales strategy',
      'Marketing',
      'Client relationships',
    ],
    initials: 'JP',
    accentColor: '#10B981',
    gradientFrom: '#10B981',
    gradientTo: '#06B6D4',
  },
  {
    id: 'kuro',
    name: 'Kuro',
    role: 'Project & Quality Manager',
    responsibilities: [
      'Project coordination',
      'Quality assurance',
      'Testing',
      'Project documentation',
      'Client feedback management',
    ],
    initials: 'KU',
    accentColor: '#F59E0B',
    gradientFrom: '#F59E0B',
    gradientTo: '#EF4444',
  },
];
