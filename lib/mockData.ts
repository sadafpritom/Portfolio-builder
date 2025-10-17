import { Portfolio, Template } from './types';

export const mockTemplates: Template[] = [
  {
    id: 'modern-glass',
    name: 'Modern Glass',
    description: 'A sleek glassmorphic design with gradient accents',
    thumbnail: 'https://images.pexels.com/photos/8438922/pexels-photo-8438922.jpeg?auto=compress&cs=tinysrgb&w=800',
    preview: 'Modern minimalist layout with glassmorphism effects'
  },
  {
    id: 'professional-dark',
    name: 'Professional Dark',
    description: 'Elegant dark theme perfect for tech professionals',
    thumbnail: 'https://images.pexels.com/photos/7431925/pexels-photo-7431925.jpeg?auto=compress&cs=tinysrgb&w=800',
    preview: 'Dark mode with subtle animations'
  },
  {
    id: 'creative-bright',
    name: 'Creative Bright',
    description: 'Bold and colorful design for creative portfolios',
    thumbnail: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
    preview: 'Vibrant colors with playful elements'
  }
];

export const mockPortfolios: Portfolio[] = [
  {
    id: '1',
    personalInfo: {
      name: 'Alex Johnson',
      title: 'Full Stack Developer',
      email: 'alex@example.com',
      phone: '+1 234 567 8900',
      location: 'San Francisco, CA',
      bio: 'Passionate developer with 5 years of experience building web applications'
    },
    skills: [
      { id: '1', name: 'React', level: 90 },
      { id: '2', name: 'TypeScript', level: 85 },
      { id: '3', name: 'Node.js', level: 80 }
    ],
    experience: [
      {
        id: '1',
        company: 'Tech Corp',
        position: 'Senior Developer',
        startDate: '2021-01',
        endDate: '2024-01',
        current: false,
        description: 'Led development of customer-facing applications'
      }
    ],
    projects: [
      {
        id: '1',
        title: 'E-Commerce Platform',
        description: 'Built a full-stack e-commerce solution',
        technologies: ['React', 'Node.js', 'MongoDB'],
        link: 'https://example.com'
      }
    ],
    socialLinks: [
      { id: '1', platform: 'GitHub', url: 'https://github.com', icon: 'github' },
      { id: '2', platform: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' }
    ],
    templateId: 'modern-glass',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20'
  },
  {
    id: '2',
    personalInfo: {
      name: 'Sarah Chen',
      title: 'UI/UX Designer',
      email: 'sarah@example.com',
      phone: '+1 234 567 8901',
      location: 'New York, NY',
      bio: 'Creative designer focused on user-centered design solutions'
    },
    skills: [
      { id: '1', name: 'Figma', level: 95 },
      { id: '2', name: 'Adobe XD', level: 88 },
      { id: '3', name: 'Prototyping', level: 90 }
    ],
    experience: [
      {
        id: '1',
        company: 'Design Studio',
        position: 'Lead Designer',
        startDate: '2020-06',
        endDate: '',
        current: true,
        description: 'Creating beautiful user experiences'
      }
    ],
    projects: [
      {
        id: '1',
        title: 'Mobile Banking App',
        description: 'Redesigned banking experience for mobile users',
        technologies: ['Figma', 'Prototyping', 'User Research']
      }
    ],
    socialLinks: [
      { id: '1', platform: 'Dribbble', url: 'https://dribbble.com', icon: 'palette' },
      { id: '2', platform: 'Behance', url: 'https://behance.net', icon: 'briefcase' }
    ],
    templateId: 'creative-bright',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-15'
  }
];

export const emptyPortfolio: Portfolio = {
  id: '',
  personalInfo: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    bio: ''
  },
  skills: [],
  experience: [],
  projects: [],
  socialLinks: [],
  templateId: 'modern-glass',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};
