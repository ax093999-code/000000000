export type Language = 'en' | 'ar' | 'de';

export type Theme = 'light' | 'dark';

export interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
}

export interface Translations {
  nav: {
    home: string;
    portfolio: string;
    about: string;
    contact: string;
  };
  hero: {
    role: string;
    greeting: string;
    cta: string;
  };
  about: {
    title: string;
    description: string;
    skills: string[];
  };
  portfolio: {
    title: string;
    viewProject: string;
  };
  contact: {
    title: string;
    getInTouch: string;
    email: string;
    whatsapp: string;
    instagram: string;
  };
}