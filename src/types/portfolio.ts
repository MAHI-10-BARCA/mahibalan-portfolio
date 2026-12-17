export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface FocusArea {
  title: string;
  summary: string;
  icon: 'code' | 'layers' | 'brain' | 'cloud';
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: 'cpu' | 'code' | 'database' | 'globe' | 'layers' | 'wrench';
  skills: string[];
}

export type ProjectVisualType =
  | 'hospital'
  | 'partyhub'
  | 'penalty'
  | 'steganography';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl: string | null;
  githubFallbackProfileUrl: string;
  liveUrl?: string;
  visualType: ProjectVisualType;
  accentColor: 'emerald' | 'indigo' | 'amber' | 'cyan';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  domain: string;
  icon: 'cloud' | 'binary' | 'chart';
}
