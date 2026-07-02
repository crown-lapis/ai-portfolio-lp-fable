export interface Achievement {
  id: string;
  title: string;
  summary: string;
  result: string;
  tools: string[];
  category: string;
  date: string;
  image: string;
  url: string;
  isPublic: boolean;
  order: number;
}

export interface Skill {
  id: string;
  category: string;
  title: string;
  description: string;
  level: string;
  tools: string[];
  isPublic: boolean;
  order: number;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  acquiredDate: string;
  description: string;
  category: string;
  isPublic: boolean;
  order: number;
}

export interface Work {
  id: string;
  title: string;
  slug: string;
  type: string;
  summary: string;
  role: string;
  tools: string[];
  image: string;
  url: string;
  isPublic: boolean;
  order: number;
}

export interface Badge {
  id: string;
  label: string;
  emphasis: string;
  isPublic: boolean;
  order: number;
}

export interface Consultation {
  id: string;
  text: string;
  isPublic: boolean;
  order: number;
}

export interface Profile {
  name: string;
  title: string;
  catchcopy: string;
  description: string;
  bio: string[];
  tags: string[];
  image: string;
}

export interface Contacts {
  email: string;
  googleFormUrl: string;
  lineUrl: string;
  threadsUrl: string;
  noteUrl: string;
  xUrl: string;
}
