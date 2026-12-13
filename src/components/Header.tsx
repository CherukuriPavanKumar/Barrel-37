import { useState } from 'react';
import { Menu, X, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ActivePage, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CONTACT_CONFIG } from '../data/contact';

interface HeaderProps {
  activePage: ActivePage;
  activeSection: 'top' | 'menu' | 'find-us';
  onNavigateHomeSection: (section: 'top' | 'menu' | 'find-us') => void;
  setActivePage: (page: ActivePage) => void;
  currentTime: string;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export default function Header({
  activePage,
  activeSection,
  onNavigateHomeSection,
  setActivePage,
  currentTime,
  language,
  setLanguage,
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const navLinks: { label: string; section: 'top' | 'menu' | 'find-us' }[] = [
    { label: t.home, section: 'top' },
    { label: t.menu, section: 'menu' },
    { label: t.findUs, section: 'find-us' },
  ];

  const handleSectionClick = (section: 'top' | 'menu' | 'find-us') => {
    onNavigateHomeSection(section);
    setIsOpen(false);
  };

  const handleReserveClick = () => {
    setActivePage('reservation');
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#181818] bg-black/95 backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Left: Barrel 37 Logo + Primary Navigation */}
          <div className="flex items-center gap-8 lg:gap-12 min-w-0">
            <button
              id="header_logo_btn"
              type="button"
              onClick={() => handleSectionClick('top')}
              className="group flex items-center gap-3 cursor-pointer text-left shrink-0"
              aria-label={CONTACT_CONFIG.businessName}
            >
              <img
                src="/logo.jpg"
                alt={CONTACT_CONFIG.businessName}
                className="h-10 md:h-11 w-auto object-contain"
              />
              <div className="hidden sm:flex flex-col leading-none">
                <span className="font-serif text-sm md:text-base tracking-[0.18em] font-semibold text-cream group-hover:text-gold transition-colors">
                  {CONTACT_CONFIG.shortBrand}
                </span>
                <span className="font-mono text-[8px] tracking-[0.22em] text-[#8C8476] uppercase mt-1">
                  {t.brandSub}
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links alongside Logo */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = activePage === 'home' && activeSection === link.section;
                return (
                  <button
                    id={`navbar_lnk_${link.section}`}
                    key={link.section}
                    type="button"
                    onClick={() => handleSectionClick(link.section)}
                    className={`relative pb-1 text-[11px] uppercase tracking-[0.18em] font-medium transition-colors duration-300 cursor-pointer group ${
                      isActive ? 'text-gold font-semibold' : 'text-[#D0C9BC] hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[1.5px] bg-gold transition-all duration-300 ease-out ${
                        isActive ? 'w-full opacity-80' : 'w-0 group-hover:w-full opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Language Switcher + Primary Reservations CTA (Desktop) */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <div className="flex items-center gap-1 text-[11px] font-mono tracking-widest border border-neutral-800 px-2 py-1 bg-neutral-950">
              <button
                id="header_lang_pl"
                type="button"
                onClick={() => setLanguage('pl')}
                className={`transition-colors cursor-pointer px-1.5 py-0.5 ${
                  language === 'pl' ? 'text-gold font-semibold' : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                PL
              </button>
              <span className="text-neutral-800">/</span>
              <button
                id="header_lang_en"
                type="button"
                onClick={() => setLanguage('en')}
                className={`transition-colors cursor-pointer px-1.5 py-0.5 ${
                  language === 'en' ? 'text-gold font-semibold' : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                EN
              </button>
            </div>

            <button
              id="navbar_btn_reservation"
              type="button"
              onClick={handleReserveClick}
              className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] font-bold transition-all cursor-pointer rounded-none border ${
                activePage === 'reservation'
                  ? 'bg-gold-dark border-gold-dark text-black'
                  : 'bg-gold hover:bg-gold-dark border-gold text-black'
              }`}
            >
              {t.bookTable}
            </button>
          </div>

          {/* Mobile Controls: Language Toggle + Reservations Shortcut + Hamburger */}
          <div className="flex lg:hidden items-center gap-2.5 ml-auto shrink-0">
            <div className="flex items-center gap-1 text-[10px] font-mono border border-neutral-800 px-1.5 py-1 bg-neutral-950">
              <button
                id="mobile_lang_pl"
                type="button"
                onClick={() => setLanguage('pl')}
                className={`px-1.5 py-1 min-h-[28px] cursor-pointer ${
                  language === 'pl' ? 'text-gold font-bold' : 'text-neutral-500'
                }`}
              >
                PL
              </button>
              <span className="text-neutral-800">/</span>
              <button
                id="mobile_lang_en"
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-1 min-h-[28px] cursor-pointer ${
                  language === 'en' ? 'text-gold font-bold' : 'text-neutral-500'
                }`}
              >
                EN
              </button>
            </div>

            <button
              id="mobile_book_shortcut"
              type="button"
              onClick={handleReserveClick}
              className="px-3 py-2 min-h-[38px] bg-gold text-black text-[10px] uppercase tracking-wider font-bold cursor-pointer"
            >
              {language === 'pl' ? 'Rezerwuj' : 'Book'}
            </button>

            <button
              id="mobile_menu_trigger"
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={22} className="text-gold" /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile_nav_overlay"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden absolute top-20 left-0 w-full bg-[#080808] border-b border-[#222] z-40 shadow-2xl overflow-y-auto max-h-[80vh]"
          >
            <div className="flex flex-col gap-3 py-6 px-6 font-sans">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = activePage === 'home' && activeSection === link.section;
                  return (
                    <button
                      id={`mobile_lnk_${link.section}`}
                      key={link.section}
                      type="button"
                      onClick={() => handleSectionClick(link.section)}
                      className={`text-xs uppercase tracking-[0.2em] font-medium py-3.5 px-4 w-full text-left hover:bg-[#111] transition-all cursor-pointer ${
                        isActive ? 'text-gold font-bold bg-[#0d0d0d] border-l-2 border-gold' : 'text-neutral-300'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
                <button
                  id="mobile_lnk_reservation"
                  type="button"
                  onClick={handleReserveClick}
                  className={`text-xs uppercase tracking-[0.2em] font-semibold py-3.5 px-4 w-full text-left transition-all cursor-pointer ${
                    activePage === 'reservation'
                      ? 'bg-gold text-black'
                      : 'border border-gold/40 text-gold hover:bg-gold hover:text-black'
                  }`}
                >
                  {t.bookTable}
                </button>
              </div>

              <div className="h-[1px] bg-neutral-800 my-2" />

              <div className="flex items-center justify-between text-[10px] text-neutral-500 font-mono">
                <span>KRAKÓW · ul. DIETLA 37</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={11} className="text-gold" />
                  {currentTime}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
