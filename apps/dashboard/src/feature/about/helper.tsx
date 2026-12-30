import type {TBreadcrumb} from '@/components/header';

export const AboutBreadcrumb: TBreadcrumb[] = [
  {title: 'الرئيسية', url: '/'},
  {title: 'عن المطورين', url: '/about'}
];

type TDevelopers = {
  id: number;
  name: string;
  role: string;
  status: string;
  bio: string;
  stats: {
    experience: string;
    projects: string;
  };
  stack: {
    frontend?: string[];
    backend?: string[];
    tools?: string[];
  };
  initials: string;
  socials: {
    github?: string;
    linkedin?: string;
    portfolio?: string;
    email?: string;
  };
};

// Experience is computed from the year the developer started, so it grows
// automatically every year instead of being a hard-coded number.
const formatExperience = (startYear: number): string => {
  const years = Math.max(0, new Date().getFullYear() - startYear);
  if (years === 0) return 'أقل من سنة';
  if (years === 1) return '+1 سنة';
  if (years === 2) return '+2 سنتين';
  return `+${years} سنوات`;
};

export const developers: TDevelopers[] = [
  {
    id: 1,
    name: 'عبدالرحمن منير الجعيدي',
    role: 'مطور فول ستاك (MERN / Next.js / NestJS)',
    status: 'يعمل على تطوير النظام 🚀',
    bio: 'مبرمج فول ستاك متخصص في MERN Stack وإطارات Next.js و NestJS، يبني تطبيقات ويب حديثة وعالية الأداء.',
    stats: {experience: formatExperience(2024), projects: '+12 مشروع'},
    stack: {
      frontend: ['Next.js', 'React', 'Tailwind', 'TypeScript', 'Zustand'],
      backend: ['Node.js', 'Express', 'NestJS', 'MongoDB', 'Prisma'],
      tools: ['Git', 'Figma', 'VS Code']
    },
    initials: 'عج',
    socials: {
      github: 'https://github.com/abdulrahman-aljaedi',
      linkedin: 'https://www.linkedin.com/in/abdulrahman-aljaedi',
      portfolio: 'https://abdulrahman-aljaedi.dev',
      email: 'mailto:abdulrahman.aljaedi@example.com'
    }
  },
  {
    id: 2,
    name: 'عبدالله محمد النهدي',
    role: 'مطور باك اند (.NET)',
    status: 'يشارك في تطوير الأنظمة ✨',
    bio: 'مبرمج باك اند متخصص في .NET والمكتبات الأساسية (ASP.NET Core, Entity Framework, SQL Server) لبناء حلول قوية وموثوقة.',
    stats: {experience: formatExperience(2025), projects: '+6 مشروع'},
    stack: {
      frontend: ['HTML/CSS', 'JavaScript', 'TypeScript'],
      backend: ['.NET', 'C#', 'ASP.NET Core', 'SQL Server', 'Entity Framework'],
      tools: ['Git', 'Visual Studio', 'Postman']
    },
    initials: 'عن',
    socials: {
      github: 'https://github.com/abdullah-alnahdi',
      linkedin: 'https://www.linkedin.com/in/abdullah-alnahdi',
      portfolio: 'https://abdullah-alnahdi.dev',
      email: 'mailto:abdullah.alnahdi@example.com'
    }
  },
  {
    id: 3,
    name: 'احمد مزاحم باجابر',
    role: 'مصمم UI/UX',
    status: 'يصمّم تجربة المستخدم ✨',
    bio: 'مصمم واجهات وتجربة مستخدم، يركّز على إنشاء تصاميم جذابة وسهلة الاستخدام.',
    stats: {experience: formatExperience(2025), projects: '+8 مشروع'},
    stack: {
      frontend: ['HTML/CSS', 'Tailwind'],
      tools: ['Figma', 'Adobe XD', 'Illustrator', 'Git']
    },
    initials: 'أب',
    socials: {
      github: 'https://github.com/ahmed-bajaber',
      linkedin: 'https://www.linkedin.com/in/ahmed-bajaber',
      portfolio: 'https://ahmed-bajaber.design',
      email: 'mailto:ahmed.bajaber@example.com'
    }
  },
  {
    id: 4,
    name: 'عبدالله منير الجعيدي',
    role: 'مطور باك اند (.NET)',
    status: 'يشارك في تطوير الأنظمة ✨',
    bio: 'مبرمج باك اند متخصص في .NET والمكتبات الأساسية (ASP.NET Core, Entity Framework, SQL Server) لبناء حلول قوية وموثوقة.',
    stats: {experience: formatExperience(2026), projects: '+5 مشروع'},
    stack: {
      frontend: ['HTML/CSS', 'JavaScript', 'TypeScript'],
      backend: ['.NET', 'C#', 'ASP.NET Core', 'SQL Server', 'Entity Framework'],
      tools: ['Git', 'Visual Studio', 'Postman']
    },
    initials: 'عج',
    socials: {
      github: 'https://github.com/abdullah-m-aljaedi',
      linkedin: 'https://www.linkedin.com/in/abdullah-m-aljaedi',
      portfolio: 'https://abdullah-m-aljaedi.dev',
      email: 'mailto:abdullah.m.aljaedi@example.com'
    }
  }
];