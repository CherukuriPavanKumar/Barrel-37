import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { ActivePage, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CONTACT_CONFIG } from '../data/contact';

interface HeroProps {
  onExploreMenu: () => void;
  setActivePage: (page: ActivePage) => void;
  language: Language;
}

export default function Hero({ onExploreMenu, setActivePage, language }: HeroProps) {
  const t = TRANSLATIONS[language];

  // Authentic Barrel 37 interior venue photograph
  const VENUE_HERO_IMAGE = '/images/IMG_3787.jpeg';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section
      id="top"
      className="relative min-h-[78vh] md:min-h-[84vh] flex items-center border-b border-[#181818] overflow-hidden bg-black"
    >
      {/* Full-bleed authentic Barrel 37 interior background */}
      <div className="absolute inset-0">
        <img
          src={VENUE_HERO_IMAGE}
          alt={`${CONTACT_CONFIG.businessName} interior in Kraków`}
          className="w-full h-full object-cover object-[center_58%] opacity-75"
          referrerPolicy="no-referrer"
        />
        {/* Left-to-right and vertical dark gradient overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />
      </div>

      {/* Left-aligned Brand & Primary Actions */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-28">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl flex flex-col items-start gap-6"
        >
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2.5 font-mono text-[10px] md:text-[11px] tracking-[0.28em] text-gold uppercase"
          >
            <span className="w-1.5 h-1.5 bg-gold rounded-full" />
            <span>{t.heroPreTitle}</span>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-3">
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif tracking-[0.06em] leading-[0.95] text-cream uppercase">
              {t.heroTitle2}
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl font-serif italic font-light text-gold tracking-wide">
              {t.heroTitle1}
            </p>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-sm md:text-base text-neutral-300 font-sans max-w-lg leading-relaxed"
          >
            {t.heroDesc}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
            <button
              id="hero_btn_menu"
              type="button"
              onClick={onExploreMenu}
              className="px-8 py-4 bg-gold hover:bg-gold-dark text-black text-xs uppercase tracking-[0.2em] font-bold transition-all cursor-pointer rounded-none border border-gold flex items-center gap-2.5 shadow-lg"
            >
              <span>{t.btnMenu}</span>
              <ArrowRight size={15} />
            </button>

            <button
              id="hero_btn_book"
              type="button"
              onClick={() => setActivePage('reservation')}
              className="px-8 py-4 bg-black/70 hover:bg-white/10 text-xs text-cream uppercase tracking-[0.2em] font-semibold transition-all cursor-pointer rounded-none border border-white/25 hover:border-gold/60 flex items-center gap-2.5 backdrop-blur-xs"
            >
              <Calendar size={14} className="text-gold" />
              <span>{t.btnBook}</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
