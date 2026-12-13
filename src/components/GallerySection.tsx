import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface GallerySectionProps {
  language: Language;
}

const GALLERY_IMAGES = [
  {
    src: '/images/IMG_3787.jpeg',
    altEn: 'Barrel 37 Bar and Kitchen main seating area and bar counter',
    altPl: 'Sala główna oraz bar w Barrel 37 Bar and Kitchen',
  },
  {
    src: '/images/IMG_3546.jpeg',
    altEn: 'Barrel 37 Bar and Kitchen interior tables under neon lights',
    altPl: 'Wnętrze i stoliki w Barrel 37 Bar and Kitchen w świetle neonów',
  },
  {
    src: '/images/IMG_3798.jpeg',
    altEn: 'Neon wall installation inside Barrel 37 Bar and Kitchen',
    altPl: 'Instalacja neonowa na ścianie w Barrel 37 Bar and Kitchen',
  },
  {
    src: '/images/IMG_3801.jpeg',
    altEn: 'Framed artwork inside Barrel 37 Bar and Kitchen',
    altPl: 'Obraz ścienny we wnętrzu Barrel 37 Bar and Kitchen',
  },
];

export default function GallerySection({ language }: GallerySectionProps) {
  const t = TRANSLATIONS[language];

  return (
    <section id="gallery" className="scroll-mt-20 bg-[#030303] text-[#F4F0EA] py-16 md:py-24 border-b border-[#181818]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center flex flex-col items-center gap-3 mb-12 md:mb-16">
          <h2 className="text-4xl md:text-6xl font-serif tracking-tight text-cream">
            {t.galleryTitle}
          </h2>
          <div className="h-[1px] bg-neutral-900 w-24 my-1" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GALLERY_IMAGES.map((image) => (
            <div
              key={image.src}
              className="border border-neutral-900 bg-neutral-950 p-1.5 overflow-hidden group"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-black">
                <img
                  src={image.src}
                  alt={language === 'pl' ? image.altPl : image.altEn}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
