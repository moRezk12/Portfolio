export type Language = 'ar' | 'en';
export type ThemeMode = 'dark' | 'light';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface LocalizedList {
  ar: string[];
  en: string[];
}

export interface TimelineItem {
  period: string;
  phase: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
  tags: string[];
}

export interface EducationItem {
  icon: string;
  image: string | null;
  period: string;
  title: LocalizedText;
  place: LocalizedText;
}

export type SkillCategory = 'all' | 'frameworks' | 'core' | 'state_tools';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  level: number;
  icon: string;
  note: LocalizedText;
}

export type ProjectCategory = 'all' | 'work' | 'personal';
export type ProjectCapability = 'i18n' | 'darkMode';

export interface ProjectVideo {
  src: string;
  label: LocalizedText;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  gradient: string;
  image: string | null;
  icon: string;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  shortDesc: LocalizedText;
  learned: LocalizedText;
  features: LocalizedList;
  tech: string[];
  capabilities?: ProjectCapability[];
  liveUrl: string | null;
  repoUrl: string | null;
  videos?: ProjectVideo[];
}

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
}
