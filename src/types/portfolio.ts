export interface Profile {
  name: string;
  role: string;
  intro: string;
  location: string;
  availability: string;
  visionTitle: string;
  visionText: string;
  personalTitle: string;
  personalText: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface EducationItem {
  institution: string;
  course: string;
  period: string;
}

export interface Certification {
  title: string;
}
