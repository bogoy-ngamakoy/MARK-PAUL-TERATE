export type DeviceType = 'iphone' | 'pixel' | 'tablet';
export type AppId = 'aurapulse' | 'quickbite' | 'novapay' | 'zenithchat' | 'taskflow';

export interface MobileAppProject {
  id: AppId;
  name: string;
  tagline: string;
  description: string;
  category: string;
  color: string;
  iconName: string;
  badge: string;
  rating: number;
  downloads: string;
  architectureHighlights: string[];
  techStack: string[];
  githubUrl: string;
  demoMetrics: {
    fps: string;
    bundleSize: string;
    startupTime: string;
  };
  screensCount: number;
  expoSnackUrl?: string;
  expoDependencies?: string[];
  sampleCodeSnippet: {
    filename: string;
    language: string;
    code: string;
  };
}

export interface SkillCategory {
  title: string;
  icon: string;
  description: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    experience: string;
    isPrimary?: boolean;
  }[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  type: 'Education' | 'Experience' | 'Leadership' | 'Project';
  description: string;
  highlights: string[];
  badges: string[];
}

export interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  projectType: 'Mobile App' | 'Full-Stack' | 'Consulting' | 'Other';
}
