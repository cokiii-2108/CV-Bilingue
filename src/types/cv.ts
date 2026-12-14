export type Locale = "es" | "en";

export type CvThemeId = "slate" | "emerald" | "burgundy" | "navy" | "charcoal";

export interface LocalizedText {
  es: string;
  en: string;
}

export interface BulletItem {
  id: string;
  text: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  company: string;
  period: LocalizedText;
  role: LocalizedText;
  highlights: BulletItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  period: string;
  title: LocalizedText;
}

export interface CourseItem {
  id: string;
  name: LocalizedText;
  issuer: LocalizedText;
  year: string;
  details?: LocalizedText;
}

export interface LanguageItem {
  id: string;
  language: LocalizedText;
  level: LocalizedText;
}

export interface CvData {
  activeLocale: Locale;
  themeId: CvThemeId;
  photoDataUrl: string | null;
  fullName: string;
  headline: LocalizedText;
  phone: string;
  email: string;
  location: LocalizedText;
  profile: LocalizedText;
  skills: LocalizedText[];
  tools: string[];
  languages: LanguageItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  courses: CourseItem[];
}
