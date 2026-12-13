import { ActivePage, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CONTACT_CONFIG } from '../data/contact';

interface FooterProps {
  onNavigateHomeSection: (section: 'top' | 'menu' | 'find-us') => void;
  setActivePage: (page: ActivePage) => void;
  language: Language;
}

export default function Footer({ onNavigateHomeSection, setActivePage, language }: FooterProps) {
  const t = TRANSLATIONS[language];

  return (
    <footer className="bg-black border-t border-[#181818] text-[#F4F0EA]">
      {/* Upper footer grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <button
            id="footer_logo_btn"
            type="button"
            onClick={() => onNavigateHomeSection('top')}
            className="flex flex-col items-start cursor-pointer group text-left self-start"
          >
            <span className="text-xl font-serif tracking-[0.18em] font-bold text-cream group-hover:text-gold transition-colors">
              {CONTACT_CONFIG.shortBrand}
            </span>
            <span className="mt-1 font-mono text-[8px] tracking-[0.22em] text-[#8C8476] uppercase">
              {t.brandSub}
            </span>
          </button>

          <p className="text-xs text-neutral-400 font-sans leading-relaxed mt-1 max-w-sm">
            {t.findAboutShort}
          </p>
        </div>

        {/* Navigation Quick Links */}
        <div className="flex flex-col gap-4 col-span-1">
          <span className="text-[10px] text-neutral-500 uppercase tracking-[0.3em] font-mono">
            {language === 'pl' ? 'Nawigacja' : 'Navigation'}
          </span>
          <div className="flex flex-col gap-2.5 items-start">
            <button
              id="footer_lnk_home"
              type="button"
              onClick={() => onNavigateHomeSection('top')}
              className="text-xs text-[#D0C9BC] hover:text-gold transition-colors font-sans cursor-pointer uppercase tracking-wider text-left"
            >
              {t.home}
            </button>
            <button
              id="footer_lnk_menu"
              type="button"
              onClick={() => onNavigateHomeSection('menu')}
              className="text-xs text-[#D0C9BC] hover:text-gold transition-colors font-sans cursor-pointer uppercase tracking-wider text-left"
            >
              {t.menu}
            </button>
            <button
              id="footer_lnk_findus"
              type="button"
              onClick={() => onNavigateHomeSection('find-us')}
              className="text-xs text-[#D0C9BC] hover:text-gold transition-colors font-sans cursor-pointer uppercase tracking-wider text-left"
            >
              {t.findUs}
            </button>
            <button
              id="footer_lnk_reservation"
              type="button"
              onClick={() => setActivePage('reservation')}
              className="text-xs text-[#D0C9BC] hover:text-gold transition-colors font-sans cursor-pointer uppercase tracking-wider text-left"
            >
              {t.bookTable}
            </button>
          </div>
        </div>

        {/* Location & Direct Contact */}
        <div className="flex flex-col gap-4 col-span-1">
          <span className="text-[10px] text-neutral-500 uppercase tracking-[0.3em] font-mono">
            {t.location}
          </span>
          <div className="text-xs text-neutral-300 font-sans leading-relaxed space-y-2">
            <p>
              {CONTACT_CONFIG.address.street}, {CONTACT_CONFIG.address.city},
              <br />
              {CONTACT_CONFIG.address.postalCode}, {CONTACT_CONFIG.address.country}
            </p>
            <p>
              <a
                href={CONTACT_CONFIG.emailHref}
                className="text-[11px] text-neutral-400 hover:text-gold transition-colors font-mono"
              >
                {CONTACT_CONFIG.email}
              </a>
            </p>
            <p>
              <a
                href={CONTACT_CONFIG.phoneHref}
                className="text-[11px] text-neutral-400 hover:text-gold transition-colors font-mono"
              >
                {CONTACT_CONFIG.phoneDisplay}
              </a>
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-[10px] font-mono uppercase">
              <a
                href={CONTACT_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                WhatsApp
              </a>
              {CONTACT_CONFIG.facebookUrl && (
                <a
                  href={CONTACT_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-gold"
                >
                  Facebook
                </a>
              )}
              {CONTACT_CONFIG.instagramUrl && (
                <a
                  href={CONTACT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-gold"
                >
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Hours */}
        <div className="flex flex-col gap-4 col-span-1">
          <span className="text-[10px] text-neutral-500 uppercase tracking-[0.3em] font-mono">
            {t.openingHours}
          </span>
          <p className="text-xs text-neutral-300 font-sans leading-relaxed">
            {language === 'pl' ? 'Wtorek — Niedziela' : 'Tuesday — Sunday'}
            <br />
            12:00 — 00:00
          </p>
          <div className="pt-2 border-t border-[#181818] text-[10px] text-neutral-500">
            <span className="block">
              {language === 'pl' ? 'Poniedziałek — Zamknięte' : 'Monday — Closed'}
            </span>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div className="border-t border-[#121212] bg-[#030303] py-8 text-neutral-500 text-[10px]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 font-sans tracking-widest text-[#857E73]">
          <div>
            <span>
              © 2026 BARREL 37 BAR AND KITCHEN.{' '}
              {language === 'pl' ? 'WSZELKIE PRAWA ZASTRZEŻONE.' : 'ALL RIGHTS RESERVED.'}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-gold uppercase text-[9px] tracking-widest">
              KRAKÓW · UL. JÓZEFA DIETLA 37
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
