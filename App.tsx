import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, Moon, Sun, ArrowDown, Mail, Phone, Instagram, ExternalLink } from 'lucide-react';
import Hero3DScene from './components/Hero3D';
import { CONTENT, PROJECTS, SOCIAL_LINKS } from './constants';
import { Language, Theme } from './types';

function App() {
  const [lang, setLang] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('dark');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const t = CONTENT[lang];

  // Handle Theme Change
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Handle Language Direction
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  
  const cycleLanguage = () => {
    if (lang === 'en') setLang('ar');
    else if (lang === 'ar') setLang('de');
    else setLang('en');
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setIsMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen relative font-sans ${lang === 'ar' ? 'font-ar' : ''}`}>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-serif font-bold tracking-tighter text-zinc-900 dark:text-white cursor-pointer" onClick={() => scrollToSection('home')}>
            AF<span className="text-gold-400">.</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {Object.entries(t.nav).map(([key, label]) => (
              <button
                key={key}
                onClick={() => scrollToSection(key)}
                className={`text-sm font-medium transition-colors hover:text-gold-500 ${activeSection === key ? 'text-gold-500' : 'text-zinc-600 dark:text-zinc-400'}`}
              >
                {label}
              </button>
            ))}
            <div className="h-6 w-px bg-zinc-300 dark:bg-zinc-700 mx-4" />
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
              {theme === 'dark' ? <Sun size={20} className="text-gold-400" /> : <Moon size={20} />}
            </button>
            <button onClick={cycleLanguage} className="flex items-center gap-1 text-sm font-semibold hover:text-gold-500 transition-colors">
              <Globe size={18} />
              <span className="uppercase">{lang}</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button onClick={toggleTheme} className="p-2">
              {theme === 'dark' ? <Sun size={20} className="text-gold-400" /> : <Moon size={20} />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 overflow-hidden"
            >
              <div className="flex flex-col p-6 space-y-4">
                {Object.entries(t.nav).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => scrollToSection(key)}
                    className="text-lg font-medium text-left text-zinc-800 dark:text-zinc-200"
                  >
                    {label}
                  </button>
                ))}
                <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-4" />
                <button onClick={cycleLanguage} className="flex items-center gap-2 font-medium">
                  <Globe size={20} />
                  Change Language ({lang.toUpperCase()})
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <Hero3DScene isDark={theme === 'dark'} />
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gold-500 dark:text-gold-400 font-medium tracking-widest text-sm md:text-base uppercase mb-4"
          >
            {t.hero.role}
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-zinc-900 dark:text-white mb-8 tracking-tight"
          >
            {t.hero.greeting}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold rounded-full hover:bg-gold-500 dark:hover:bg-gold-400 hover:text-white dark:hover:text-zinc-900 transition-all duration-300 shadow-lg shadow-gold-500/20"
            >
              {t.hero.cta}
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-zinc-400 dark:text-zinc-600"
        >
          <ArrowDown size={24} />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white dark:bg-zinc-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="relative"
          >
             {/* Abstract shape decoration */}
             <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold-400/20 rounded-full blur-3xl"></div>
             <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-zinc-900 dark:text-white relative z-10">
               {t.about.title}
             </h2>
             <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
               {t.about.description}
             </p>
             <div className="flex flex-wrap gap-3">
               {t.about.skills.map((skill, idx) => (
                 <span key={idx} className="px-4 py-2 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300">
                   {skill}
                 </span>
               ))}
             </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[500px] w-full bg-zinc-100 dark:bg-zinc-900 rounded-2xl overflow-hidden relative shadow-2xl group"
          >
             {/* Placeholder for About Image - could be a 3D element or photo */}
             <img 
               src="https://picsum.photos/800/800?grayscale" 
               alt="Ahmed Fayez Workspace" 
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent"></div>
             <div className="absolute bottom-8 left-8 text-white">
                <p className="text-gold-400 font-serif italic text-xl">Ahmed Fayez</p>
                <p className="text-sm opacity-80">Designer</p>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 px-6 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-zinc-900 dark:text-white mb-4">{t.portfolio.title}</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative h-[400px] perspective-1000"
              >
                <div className="w-full h-full bg-white dark:bg-zinc-800 rounded-xl overflow-hidden shadow-xl transition-all duration-500 transform group-hover:-translate-y-2 group-hover:shadow-2xl">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-zinc-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center backdrop-blur-sm">
                    <span className="text-gold-400 text-sm font-semibold tracking-wider uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-white mb-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200">
                      {project.title}
                    </h3>
                    <button className="flex items-center gap-2 px-6 py-2 border border-white/30 rounded-full text-white hover:bg-white hover:text-zinc-900 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-300">
                      <span>{t.portfolio.viewProject}</span>
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-zinc-900 dark:text-white mb-4">{t.contact.title}</h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-12 text-lg">{t.contact.getInTouch}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <a 
              href={`mailto:${SOCIAL_LINKS.email}`} 
              className="flex flex-col items-center p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 hover:bg-gold-50 dark:hover:bg-zinc-800/80 transition-all duration-300 border border-zinc-100 dark:border-zinc-800 hover:border-gold-200 group"
            >
              <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center shadow-lg mb-4 text-zinc-900 dark:text-white group-hover:text-gold-500 transition-colors">
                <Mail size={24} />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">{t.contact.email}</h3>
              <p className="text-sm text-zinc-500">{SOCIAL_LINKS.email}</p>
            </a>

            <a 
              href={SOCIAL_LINKS.whatsappUrl} 
              target="_blank" 
              rel="noreferrer"
              className="flex flex-col items-center p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 hover:bg-gold-50 dark:hover:bg-zinc-800/80 transition-all duration-300 border border-zinc-100 dark:border-zinc-800 hover:border-gold-200 group"
            >
              <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center shadow-lg mb-4 text-zinc-900 dark:text-white group-hover:text-gold-500 transition-colors">
                <Phone size={24} />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">{t.contact.whatsapp}</h3>
              <p className="text-sm text-zinc-500">{SOCIAL_LINKS.whatsapp}</p>
            </a>

            <a 
              href={SOCIAL_LINKS.instagramUrl} 
              target="_blank" 
              rel="noreferrer"
              className="flex flex-col items-center p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 hover:bg-gold-50 dark:hover:bg-zinc-800/80 transition-all duration-300 border border-zinc-100 dark:border-zinc-800 hover:border-gold-200 group"
            >
              <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center shadow-lg mb-4 text-zinc-900 dark:text-white group-hover:text-gold-500 transition-colors">
                <Instagram size={24} />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">{t.contact.instagram}</h3>
              <p className="text-sm text-zinc-500">@{SOCIAL_LINKS.instagram}</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-zinc-50 dark:bg-zinc-950 text-center border-t border-zinc-200 dark:border-zinc-900">
        <p className="text-zinc-500 dark:text-zinc-500 text-sm">
          &copy; {new Date().getFullYear()} Ahmed Fayez. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;