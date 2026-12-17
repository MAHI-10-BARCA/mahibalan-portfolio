import type {
  CertificationItem,
  FocusArea,
  NavItem,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Mahibalan G',
  brandMark: 'MAHIBALAN G',
  shortName: 'Mahibalan',
  role: 'Information Technology Undergraduate | Aspiring Software Engineer',
  education: {
    institution: 'Madras Institute of Technology',
    university: 'Anna University, Chennai',
    degree: 'B.Tech Information Technology',
    period: '2023–Present',
    cgpa: '7.64/10',
    status: 'Undergraduate Student',
  },
  email: 'mahiabalan.g.2006@gmail.com',
  phone: '+91 9150163897',
  phoneHref: 'tel:+919150163897',
  githubUrl: 'https://github.com/MAHI-10-BARCA',
  githubHandle: 'MAHI-10-BARCA',
  linkedinUrl: 'https://linkedin.com/in/mahibalan-govindarasu-a5a36a216',
  linkedinLabel: 'mahibalan-govindarasu',
  resumePath: '/Mahibalan_G_Resume.pdf',
  resumeFileName: 'Mahibalan_G_Resume.pdf',
  profileImagePath: '/mahibalan-profile.jpg',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_CONTENT = {
  eyebrow: 'B.Tech IT · Madras Institute of Technology',
  heading: "Hi, I'm Mahibalan.",
  supportingHeadline: 'Building Digital Experiences Through Code.',
  description:
    "I'm an Information Technology undergraduate passionate about software development, full-stack engineering, and intelligent technologies. I enjoy transforming ideas into practical applications and exploring technologies that solve real-world problems.",
} as const;

export const FOCUS_AREAS: FocusArea[] = [
  {
    title: 'Software Development',
    summary:
      'Writing maintainable, well-structured software backed by solid algorithms, OOP, and system design fundamentals.',
    icon: 'code',
  },
  {
    title: 'Full-Stack Web Development',
    summary:
      'Building responsive user interfaces paired with structured REST APIs, real-time sockets, and relational or document databases.',
    icon: 'layers',
  },
  {
    title: 'Artificial Intelligence & ML',
    summary:
      'Exploring predictive modeling, pattern identification, and intelligent workflows using Python and Scikit-learn.',
    icon: 'brain',
  },
  {
    title: 'Cloud Computing',
    summary:
      'Learning cloud engineering workflows, containerization, and modern CI/CD practices for reliable application delivery.',
    icon: 'cloud',
  },
];

export const ABOUT_CONTENT = {
  heading: 'A Little About Me',
  paragraphs: [
    "I'm currently pursuing my B.Tech in Information Technology at Madras Institute of Technology, Anna University. I enjoy exploring different areas of software engineering, from developing full-stack applications to experimenting with machine learning and emerging technologies.",
    'I believe in learning by building. Through academic and personal projects, I continuously work on improving my technical skills, understanding software architecture, and developing practical solutions.',
  ],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'core-concepts',
    title: 'Core Concepts',
    icon: 'cpu',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'DBMS',
    ],
  },
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    icon: 'code',
    skills: ['C', 'C++', 'Python', 'Java', 'Solidity'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'database',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    icon: 'globe',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'technologies-frameworks',
    title: 'Technologies & Frameworks',
    icon: 'layers',
    skills: ['React', 'Node.js', 'Spring Boot'],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'wrench',
    skills: ['VS Code', 'Git', 'GitHub', 'Postman', 'Docker', 'Jenkins'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hospital-management-system',
    title: 'Hospital Management System',
    subtitle: 'Full-Stack Healthcare Platform',
    description:
      'Developed a full-stack hospital management application for managing patient records, doctor information, appointments, and prescriptions.',
    technologies: ['React', 'Spring Boot', 'MySQL'],
    features: [
      'Patient management',
      'Doctor management',
      'Appointment management',
      'Prescription management',
      'REST API integration',
      'Authentication and authorization',
    ],
    githubUrl: 'https://github.com/MAHI-10-BARCA/hospital-management',
    githubFallbackProfileUrl: 'https://github.com/MAHI-10-BARCA?tab=repositories',
    visualType: 'hospital',
    accentColor: 'emerald',
  },
  {
    id: 'partyhub',
    title: 'PartyHub',
    subtitle: 'Interactive Multiplayer Gaming Platform',
    description:
      'Developed a browser-based multiplayer gaming platform featuring room creation and interactive multiplayer games.',
    technologies: ['React', 'Node.js', 'Socket.IO'],
    features: [
      'Multiplayer room creation',
      'Real-time gameplay',
      'Ludo',
      'UNO',
      'Chess',
      'Quiz',
      'Draw & Guess',
    ],
    // No public repository currently listed on github.com/MAHI-10-BARCA
    githubUrl: null,
    githubFallbackProfileUrl: 'https://github.com/MAHI-10-BARCA?tab=repositories',
    visualType: 'partyhub',
    accentColor: 'indigo',
  },
  {
    id: 'football-penalty-prediction',
    title: 'Football Penalty Kick Prediction System',
    subtitle: 'Machine Learning Predictive Analytics',
    description:
      'Developed a machine learning-based application to analyze football penalty data and predict penalty outcomes.',
    technologies: ['Python', 'Scikit-learn'],
    features: [
      'Football penalty data analysis',
      'Machine learning-based prediction',
      'Pattern identification',
    ],
    // No public repository currently listed on github.com/MAHI-10-BARCA
    githubUrl: null,
    githubFallbackProfileUrl: 'https://github.com/MAHI-10-BARCA?tab=repositories',
    visualType: 'penalty',
    accentColor: 'amber',
  },
  {
    id: 'secure-image-steganography',
    title: 'Secure Image Steganography',
    subtitle: 'Authenticated Encryption & LSB Hiding',
    description:
      'Developed an application to encrypt secret messages and hide them within images using LSB steganography.',
    technologies: ['React', 'FastAPI', 'Python', 'AES-256-GCM'],
    features: [
      'AES-256-GCM encryption',
      'LSB image steganography',
      'Secure message extraction',
      'Image quality analysis',
    ],
    githubUrl: 'https://github.com/MAHI-10-BARCA/secure-image-steganography',
    githubFallbackProfileUrl: 'https://github.com/MAHI-10-BARCA?tab=repositories',
    visualType: 'steganography',
    accentColor: 'cyan',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'google-cloud-engineering',
    title: 'Google Cloud Engineering Certificate',
    issuer: 'Google Cloud',
    domain: 'Cloud Computing & Infrastructure',
    icon: 'cloud',
  },
  {
    id: 'dsa-cpp',
    title: 'Data Structures and Algorithms using C/C++',
    issuer: 'Core Computer Science',
    domain: 'Algorithms & Problem Solving',
    icon: 'binary',
  },
  {
    id: 'python-data-science',
    title: 'Python with Data Science',
    issuer: 'Data & Machine Learning',
    domain: 'Python Analytics & Modeling',
    icon: 'chart',
  },
];

export const CONTACT_CONTENT = {
  heading: "Have an Idea? Let's Build Something.",
  description:
    "I'm always interested in connecting with developers, exploring opportunities, and collaborating on interesting projects.",
} as const;
