import { MapPin, Phone, Mail, Clock, Calendar, MessageCircle, Star } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CONTACT_CONFIG } from '../data/contact';

interface FindUsSectionProps {
  language: Language;
  onReserveClick: () => void;
}

function FacebookIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.07C22 6.48 17.52 2 12 2S2 6.48 2 12.07c0 4.99 3.66 9.13 8.44 9.93v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.78-3.9 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.77l-.44 2.9h-2.33V22c4.78-.8 8.43-4.94 8.43-9.93z" />
    </svg>
  );
}

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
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
          {/* Left Column: Hours, Contact Details, Direct Actions & Social */}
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
                    className="font-sans text-cream hover:text-gold transition-colors font-medium mt-1 inline-block"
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
                    className="font-sans text-cream hover:text-gold transition-colors font-medium mt-1 inline-block break-all"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Contact, Reservations & Social Actions */}
            <div className="border border-neutral-900 bg-neutral-950/40 p-6 md:p-7 space-y-4">
              {/* Primary Reservations CTA */}
              <button
                id="findus_btn_reserve"
                type="button"
                onClick={onReserveClick}
                className="w-full py-3.5 px-5 bg-gold hover:bg-gold-dark text-black text-xs font-mono uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Calendar size={14} />
                <span>{t.findBookBtn}</span>
              </button>

              {/* WhatsApp & Email row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  id="findus_link_whatsapp"
                  href={CONTACT_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 border border-neutral-800 hover:border-gold text-cream hover:text-gold text-[11px] font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle size={14} className="text-gold" />
                  <span>{t.findWhatsappBtn}</span>
                </a>

                <a
                  id="findus_link_email"
                  href={CONTACT_CONFIG.emailHref}
                  className="py-3 px-4 border border-neutral-800 hover:border-gold text-cream hover:text-gold text-[11px] font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <Mail size={14} className="text-gold" />
                  <span>{t.findEmailBtn}</span>
                </a>
              </div>

              {/* Google Reviews Action */}
              {CONTACT_CONFIG.googleReviewsUrl ? (
                <a
                  id="findus_link_google_reviews"
                  href={CONTACT_CONFIG.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 border border-neutral-800 hover:border-gold text-cream hover:text-gold text-[11px] font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <Star size={14} className="text-gold" />
                  <span>{t.findGoogleReviewsBtn}</span>
                </a>
              ) : (
                <button
                  id="findus_link_google_reviews"
                  type="button"
                  disabled
                  title={t.findLinkPending}
                  className="w-full py-3 px-4 border border-neutral-900 text-neutral-500 text-[11px] font-mono uppercase tracking-wider flex items-center justify-center gap-2 cursor-not-allowed opacity-75"
                >
                  <Star size={14} className="text-gold/60" />
                  <span>{t.findGoogleReviewsBtn}</span>
                </button>
              )}

              {/* Social Media Row: Facebook & Instagram */}
              <div className="pt-2 border-t border-neutral-900 flex items-center justify-between gap-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                  Social Media
                </span>
                <div className="flex items-center gap-3">
                  {CONTACT_CONFIG.facebookUrl ? (
                    <a
                      id="findus_link_facebook"
                      href={CONTACT_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Barrel 37 Bar and Kitchen Facebook"
                      className="px-3 py-2 border border-neutral-800 hover:border-gold text-neutral-300 hover:text-gold transition-colors flex items-center gap-2 text-[10px] font-mono uppercase"
                    >
                      <FacebookIcon size={14} />
                      <span>Facebook</span>
                    </a>
                  ) : (
                    <span
                      id="findus_link_facebook"
                      aria-disabled="true"
                      title={t.findLinkPending}
                      className="px-3 py-2 border border-neutral-900 text-neutral-500 flex items-center gap-2 text-[10px] font-mono uppercase opacity-75 cursor-not-allowed"
                    >
                      <FacebookIcon size={14} />
                      <span>Facebook</span>
                    </span>
                  )}

                  {CONTACT_CONFIG.instagramUrl ? (
                    <a
                      id="findus_link_instagram"
                      href={CONTACT_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Barrel 37 Bar and Kitchen Instagram"
                      className="px-3 py-2 border border-neutral-800 hover:border-gold text-neutral-300 hover:text-gold transition-colors flex items-center gap-2 text-[10px] font-mono uppercase"
                    >
                      <InstagramIcon size={14} />
                      <span>Instagram</span>
                    </a>
                  ) : (
                    <span
                      id="findus_link_instagram"
                      aria-disabled="true"
                      title={t.findLinkPending}
                      className="px-3 py-2 border border-neutral-900 text-neutral-500 flex items-center gap-2 text-[10px] font-mono uppercase opacity-75 cursor-not-allowed"
                    >
                      <InstagramIcon size={14} />
                      <span>Instagram</span>
                    </span>
                  )}
                </div>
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
              className="mt-4 px-6 py-4 bg-transparent hover:bg-neutral-900 border border-neutral-800 hover:border-gold text-neutral-300 hover:text-gold text-[10px] font-mono uppercase tracking-[0.2em] transition-all cursor-pointer text-center focus:outline-none flex justify-center items-center gap-2 group"
            >
              <MapPin size={12} />
              <span>
                {language === 'pl' ? 'Otwórz nawigację w Google Maps' : 'Open Directions in Google Maps'}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
