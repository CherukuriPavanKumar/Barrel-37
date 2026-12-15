import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Calendar,
  MessageCircle,
  Star,
  Facebook,
  Instagram,
  ArrowUpRight,
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CONTACT_CONFIG } from '../data/contact';
import { GoogleMarkIcon } from './GoogleMarkIcon';

interface FindUsSectionProps {
  language: Language;
  onReserveClick: () => void;
}

export default function FindUsSection({ language, onReserveClick }: FindUsSectionProps) {
  const t = TRANSLATIONS[language];

  const schedules = [
    {
      day: language === 'pl' ? 'Poniedziałek' : 'Monday',
      hours: language === 'pl' ? 'Zamknięte' : 'Closed',
    },
    {
      day: language === 'pl' ? 'Wtorek – Niedziela' : 'Tuesday – Sunday',
      hours: '12:00 – 00:00',
    },
  ];

  return (
    <section id="find-us" className="scroll-mt-20 bg-black text-[#F4F0EA] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Title & Short Factual Venue Description */}
        <div className="text-center flex flex-col items-center gap-4 mb-16">
          <span className="text-[10px] tracking-[0.3em] font-mono text-gold uppercase">
            {t.findPreTitle}
          </span>
          <h2 className="text-4xl md:text-6xl font-serif tracking-tight text-cream">
            {t.findTitle} <span className="italic font-light text-gold">{t.findTitleItalic}</span>
          </h2>
          <div className="h-[1px] bg-neutral-900 w-24 my-1" />
          <p className="text-xs md:text-sm text-neutral-300 font-sans max-w-2xl leading-relaxed text-center">
            {t.findAboutShort}
          </p>
        </div>

        {/* Info Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Hours, Contact Details & Direct Actions */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Opening Hours card */}
            <div className="border border-neutral-900 bg-neutral-950/40 p-6 md:p-7">
              <span className="text-[10px] font-mono text-gold tracking-widest uppercase flex items-center gap-1.5">
                <Clock size={12} className="text-gold" /> {t.findHoursLbl}
              </span>
              <div className="h-[1px] bg-neutral-900 w-16 my-4" />
              <div className="space-y-3.5">
                {schedules.map((sch) => (
                  <div key={sch.day} className="flex justify-between items-baseline gap-4 text-xs">
                    <span className="font-serif text-cream uppercase font-semibold">{sch.day}</span>
                    <div className="flex-grow border-b border-dotted border-neutral-850 mx-2" />
                    <span className="font-mono text-neutral-400 shrink-0">{sch.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info card */}
            <div className="border border-neutral-900 bg-neutral-950/40 p-6 md:p-7 space-y-4">
              <div className="flex items-center gap-4 text-xs">
                <div className="w-9 h-9 bg-neutral-950 border border-neutral-850 flex items-center justify-center text-gold shrink-0">
                  <MapPin size={15} />
                </div>
                <div>
                  <p className="text-[9px] font-mono text-neutral-500 uppercase leading-none">
                    {t.findAddressLbl}
                  </p>
                  <p className="font-sans text-cream font-medium mt-1">{CONTACT_CONFIG.address.full}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <div className="w-9 h-9 bg-neutral-950 border border-neutral-850 flex items-center justify-center text-gold shrink-0">
                  <Phone size={15} />
                </div>
                <div>
                  <p className="text-[9px] font-mono text-neutral-500 uppercase leading-none">
                    {t.findReservationsLbl}
                  </p>
                  <a
                    href={CONTACT_CONFIG.phoneHref}
                    className="font-sans text-cream hover:text-gold transition-colors font-medium mt-1 inline-block focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
                  >
                    {CONTACT_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <div className="w-9 h-9 bg-neutral-950 border border-neutral-850 flex items-center justify-center text-gold shrink-0">
                  <Mail size={15} />
                </div>
                <div>
                  <p className="text-[9px] font-mono text-neutral-500 uppercase leading-none">
                    {t.findEmailLbl}
                  </p>
                  <a
                    href={CONTACT_CONFIG.emailHref}
                    className="font-sans text-cream hover:text-gold transition-colors font-medium mt-1 inline-block break-all focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Contact & Reservations Actions */}
            <div className="border border-neutral-900 bg-neutral-950/40 p-6 md:p-7 space-y-3.5">
              <button
                id="findus_btn_reserve"
                type="button"
                onClick={onReserveClick}
                className="w-full py-3.5 px-5 bg-gold hover:bg-gold-dark text-black text-xs font-mono uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-cream focus-visible:outline-offset-2"
              >
                <Calendar size={14} />
                <span>{t.findBookBtn}</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  id="findus_link_whatsapp"
                  href={CONTACT_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.findWhatsappBtn} - ${CONTACT_CONFIG.phoneDisplay}`}
                  className="py-3 px-4 border border-neutral-800 hover:border-gold text-cream hover:text-gold text-[11px] font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
                >
                  <MessageCircle size={14} className="text-gold" />
                  <span>{t.findWhatsappBtn}</span>
                </a>

                <a
                  id="findus_link_email"
                  href={CONTACT_CONFIG.emailHref}
                  aria-label={`${t.findEmailBtn} - ${CONTACT_CONFIG.email}`}
                  className="py-3 px-4 border border-neutral-800 hover:border-gold text-cream hover:text-gold text-[11px] font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
                >
                  <Mail size={14} className="text-gold" />
                  <span>{t.findEmailBtn}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Map & Directions */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="border border-neutral-900 p-2 bg-neutral-950 relative overflow-hidden flex-grow min-h-[420px] flex flex-col">
              <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-gold z-10 pointer-events-none" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-gold z-10 pointer-events-none" />

              <div className="relative w-full flex-grow bg-[#020202] border border-neutral-900 overflow-hidden min-h-[420px]">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={CONTACT_CONFIG.mapsEmbedUrl}
                  style={{
                    border: 0,
                    filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(110%)',
                  }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={CONTACT_CONFIG.businessName}
                />
                <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_60px_rgba(0,0,0,1)]" />
              </div>
            </div>

            <a
              href={CONTACT_CONFIG.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 px-6 py-4 bg-transparent hover:bg-neutral-900 border border-neutral-800 hover:border-gold text-neutral-300 hover:text-gold text-[10px] font-mono uppercase tracking-[0.2em] transition-all cursor-pointer text-center flex justify-center items-center gap-2 group focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
            >
              <MapPin size={12} />
              <span>
                {language === 'pl' ? 'Otwórz nawigację w Google Maps' : 'Open Directions in Google Maps'}
              </span>
            </a>
          </div>
        </div>

        {/* Dedicated Follow Barrel 37 & Google Reviews Area */}
        <div className="mt-14 pt-12 border-t border-neutral-900">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-gold block">
                {t.followUsLabel}
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-cream tracking-tight">
                {t.followHeading}
              </h3>
            </div>
            <p className="text-xs md:text-sm text-neutral-400 font-sans max-w-md">
              {t.followSubtext}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Facebook Card */}
            <a
              id="findus_link_facebook"
              href={CONTACT_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${CONTACT_CONFIG.businessName} - ${t.facebookDesc}`}
              className="group border border-neutral-900 bg-[#070707] hover:border-[#1877F2]/60 hover:bg-[#0c0c0c] p-5 transition-all duration-300 flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-[#1877F2] focus-visible:outline-offset-2"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 bg-neutral-950 border border-neutral-800 group-hover:border-[#1877F2]/60 group-hover:bg-[#1877F2]/10 flex items-center justify-center text-gold group-hover:text-[#1877F2] shrink-0 transition-colors duration-300">
                  <Facebook size={18} />
                </div>
                <div className="min-w-0">
                  <span className="block font-serif text-lg text-cream group-hover:text-[#1877F2] transition-colors duration-300">
                    {t.facebookLabel}
                  </span>
                  <span className="block text-xs text-neutral-400 font-sans truncate">
                    {t.facebookDesc}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-neutral-600 group-hover:text-[#1877F2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0"
              />
            </a>

            {/* Instagram Card */}
            <a
              id="findus_link_instagram"
              href={CONTACT_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${CONTACT_CONFIG.businessName} - ${t.instagramDesc}`}
              className="group border border-neutral-900 bg-[#070707] hover:border-[#E4405F]/60 hover:bg-[#0c0c0c] p-5 transition-all duration-300 flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-[#E4405F] focus-visible:outline-offset-2"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 bg-neutral-950 border border-neutral-800 group-hover:border-[#E4405F]/60 group-hover:bg-[#E4405F]/10 flex items-center justify-center text-gold group-hover:text-[#E4405F] shrink-0 transition-colors duration-300">
                  <Instagram size={18} />
                </div>
                <div className="min-w-0">
                  <span className="block font-serif text-lg text-cream group-hover:text-[#E4405F] transition-colors duration-300">
                    {t.instagramLabel}
                  </span>
                  <span className="block text-xs text-neutral-400 font-sans truncate">
                    {t.instagramDesc}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-neutral-600 group-hover:text-[#E4405F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0"
              />
            </a>

            {/* Google Reviews Card (Stronger visual emphasis) */}
            <a
              id="findus_link_google_reviews"
              href={CONTACT_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${CONTACT_CONFIG.businessName} - ${t.googleReviewsLabel}`}
              className="group border border-gold/40 bg-[#0d0b08] hover:border-gold hover:bg-[#14110c] p-5 transition-all duration-300 flex items-center justify-between gap-4 gold-glow focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 bg-black border border-gold/40 group-hover:border-gold flex items-center justify-center shrink-0 transition-colors">
                  <GoogleMarkIcon size={19} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-lg text-cream group-hover:text-gold transition-colors">
                      {t.googleReviewsLabel}
                    </span>
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <Star key={idx} size={10} className="fill-gold text-gold" />
                      ))}
                    </div>
                  </div>
                  <span className="block text-xs text-neutral-300 font-sans truncate">
                    {t.googleReviewsDesc}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-gold/80 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
