export interface ContactInfo {
  phone: string;
  email?: string;
  location: string;
  github?: string;
  experience: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface WorkExperience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Project {
  name: string;
  role: string;
  period: string;
  techStack: string[];
  description: string;
  achievements: string[];
}

export interface Education {
  school: string;
  degree: string;
  major: string;
  period: string;
}

export interface ResumeData {
  name: string;
  title: string;
  summary: string;
  contact: ContactInfo;
  skills: SkillGroup[];
  workHistory: WorkExperience[];
  projects: Project[];
  education: Education[];
  certificates: string[];
}