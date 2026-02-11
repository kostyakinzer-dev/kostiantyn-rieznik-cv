export interface PersonalInfo {
  name: string;
  title: string;
  photo: string;
  email: string;
  phone: string;
  location: string;
  birthDate: string;
  github: string;
}

export interface Skill {
  name: string;
  level: number; // 1-5
}

export interface Language {
  name: string;
  level: number; // 1-5
}

export interface ExperienceItem {
  position: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string[];
}

export interface CVData {
  personalInfo: PersonalInfo;
  profile: string;
  skills: Skill[];
  languages: Language[];
  experience: ExperienceItem[];
  education: EducationItem[];
}
