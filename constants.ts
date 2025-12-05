import { Project, Translations, Language } from './types';
import { Mail, Phone, Instagram } from 'lucide-react';

export const SOCIAL_LINKS = {
  email: "ax093999@gmail.com",
  whatsapp: "01509925614",
  instagram: "AHMEDFAYEZ203",
  whatsappUrl: "https://wa.me/201509925614", 
  instagramUrl: "https://instagram.com/AHMEDFAYEZ203"
};

export const PROJECTS: Project[] = [
  { id: 1, title: "Modern Brand Identity", category: "Branding", imageUrl: "https://picsum.photos/600/800?random=1" },
  { id: 2, title: "Social Media Campaign", category: "Social Media", imageUrl: "https://picsum.photos/600/600?random=2" },
  { id: 3, title: "Luxury Product Packaging", category: "Print Design", imageUrl: "https://picsum.photos/600/700?random=3" },
  { id: 4, title: "YouTube Thumbnail Art", category: "Digital Art", imageUrl: "https://picsum.photos/800/450?random=4" },
  { id: 5, title: "Corporate Presentation", category: "Presentation", imageUrl: "https://picsum.photos/600/400?random=5" },
  { id: 6, title: "Event Poster Series", category: "Print Design", imageUrl: "https://picsum.photos/600/800?random=6" },
];

export const CONTENT: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      portfolio: "Portfolio",
      about: "About",
      contact: "Contact"
    },
    hero: {
      role: "Graphic Designer & Visual Identity Creator",
      greeting: "I am Ahmed Fayez",
      cta: "View My Work"
    },
    about: {
      title: "The Art of Visual Storytelling",
      description: "I specialize in creating premium visual identities that resonate with audiences. My work blends modern aesthetics with timeless design principles, ensuring your brand stands out in a crowded digital landscape. From high-end social media assets to comprehensive branding suites, I bring your vision to life.",
      skills: ["Brand Strategy", "Visual Identity", "Social Media Design", "Typography", "3D Visualization", "Print Design"]
    },
    portfolio: {
      title: "Selected Works",
      viewProject: "View Project"
    },
    contact: {
      title: "Let's Create Together",
      getInTouch: "Get in Touch",
      email: "Email Me",
      whatsapp: "WhatsApp",
      instagram: "Instagram"
    }
  },
  ar: {
    nav: {
      home: "الرئيسية",
      portfolio: "أعمالي",
      about: "عني",
      contact: "تواصل معي"
    },
    hero: {
      role: "مصمم جرافيك ومبتكر هويات بصرية",
      greeting: "أنا أحمد فايز",
      cta: "شاهد أعمالي"
    },
    about: {
      title: "فن السرد البصري",
      description: "أنا متخصص في إنشاء هويات بصرية فاخرة تلقى صدى لدى الجمهور. يمزج عملي بين الجماليات الحديثة ومبادئ التصميم الخالدة، مما يضمن تميز علامتك التجارية في المشهد الرقمي المزدحم. من أصول وسائل التواصل الاجتماعي الراقية إلى مجموعات العلامات التجارية الشاملة، أحقق رؤيتك.",
      skills: ["استراتيجية العلامة التجارية", "الهوية البصرية", "تصميم السوشيال ميديا", "التايبوجرافي", "التصور ثلاثي الأبعاد", "تصميم المطبوعات"]
    },
    portfolio: {
      title: "مختارات من أعمالي",
      viewProject: "عاين المشروع"
    },
    contact: {
      title: "لنبدع معاً",
      getInTouch: "تواصل معي",
      email: "راسلني",
      whatsapp: "واتساب",
      instagram: "انستجرام"
    }
  },
  de: {
    nav: {
      home: "Startseite",
      portfolio: "Portfolio",
      about: "Über mich",
      contact: "Kontakt"
    },
    hero: {
      role: "Grafikdesigner & Visuelle Identität",
      greeting: "Ich bin Ahmed Fayez",
      cta: "Meine Arbeiten"
    },
    about: {
      title: "Die Kunst des visuellen Geschichtenerzählens",
      description: "Ich bin spezialisiert auf die Erstellung erstklassiger visueller Identitäten. Meine Arbeit verbindet moderne Ästhetik mit zeitlosen Designprinzipien und sorgt dafür, dass Ihre Marke in der digitalen Landschaft hervorsticht.",
      skills: ["Markenstrategie", "Visuelle Identität", "Social Media Design", "Typografie", "3D-Visualisierung", "Printdesign"]
    },
    portfolio: {
      title: "Ausgewählte Werke",
      viewProject: "Projekt ansehen"
    },
    contact: {
      title: "Lassen Sie uns gemeinsam kreieren",
      getInTouch: "Kontaktieren",
      email: "E-Mail",
      whatsapp: "WhatsApp",
      instagram: "Instagram"
    }
  }
};