export interface Profile {
  name: string;
  role: string;
  intro: string;
  about: string[];
  email: string;
  location: string;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  description: string;
  technologies: string[];
  url?: string;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
}

export interface Certificate {
  date: string;
  title: string;
  issuer: string;
  url?: string;
}

export interface Social {
  label: string;
  url: string;
  icon: string;
}

export type NavItem = {
  label: string;
  href: string;
};
