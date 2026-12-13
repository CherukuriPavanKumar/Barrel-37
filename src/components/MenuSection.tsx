import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem, Language } from '../types';
import { Flame, X, Info } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { getLocalizedItem, getLocalizedCategory } from '../data/menuTranslations';

interface MenuSectionProps {
  language: Language;
  menuItems: MenuItem[];
}

export default function MenuSection({ language, menuItems }: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<'food' | 'alcohol'>('food');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  // Localize menu items from single source of truth
  const localizedItems = menuItems.map((item) => getLocalizedItem(item, language));
  const selectedItem = selectedItemId
    ? localizedItems.find((item) => item.id === selectedItemId) || null
    : null;

  // Filter items by main tab
  const tabItems = localizedItems.filter((item) =>
    activeTab === 'food' ? item.isFood : !item.isFood
  );

  // Group items by their sub-category
  const groupedItems = tabItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<MenuItem['category'], MenuItem[]>);

  return (
    <section id="menu" className="scroll-mt-20 bg-black text-[#F4F0EA] py-16 md:py-24 border-b border-[#181818]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Title area */}
        <div className="text-center flex flex-col items-center gap-3 mb-12 md:mb-16">
          <span className="text-[10px] tracking-[0.3em] font-mono text-gold uppercase">
            {t.cellarPreTitle}
          </span>
          <h2 className="text-4xl md:text-6xl font-serif tracking-tight text-cream">
            {t.cellarTitle}
          </h2>
          <div className="h-[1px] bg-neutral-900 w-24 my-1" />
          <p className="text-xs md:text-sm text-neutral-400 font-sans max-w-lg leading-relaxed text-center">
            {t.cellarDesc}
          </p>
        </div>

        {/* -------------------- MAIN TABS (Food / Drinks) -------------------- */}
        <div className="flex justify-center border-b border-neutral-900 pb-px mb-14">
          <div className="flex gap-8 justify-center">
            {([
              { key: 'food', label: language === 'pl' ? 'JEDZENIE' : 'FOOD' },
              { key: 'alcohol', label: language === 'pl' ? 'NAPOJE I ALKOHOLE' : 'DRINKS' },
            ] as const).map((tabObj) => (
              <button
                key={tabObj.key}
                type="button"
                onClick={() => {
                  setActiveTab(tabObj.key);
                  setSelectedItemId(null);
                }}
                className={`px-5 py-3.5 text-sm md:text-lg tracking-[0.22em] font-mono uppercase transition-all duration-300 relative border-b-2 rounded-none cursor-pointer ${
                  activeTab === tabObj.key
                    ? 'border-gold text-gold font-bold'
                    : 'border-transparent text-neutral-500 hover:text-white'
                }`}
              >
                {tabObj.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Listings Grouped by Category */}
        <div className="flex flex-col gap-16">
          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-2xl font-serif text-cream mb-8 pb-2 border-b border-neutral-800 tracking-wider">
                {getLocalizedCategory(category as MenuItem['category'], language)}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
                <AnimatePresence mode="popLayout">
                  {items.map((item, index) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.45, delay: index * 0.03 }}
                      onClick={() => setSelectedItemId(item.id)}
                      className={`p-6 flex flex-col justify-between transition-all duration-300 cursor-pointer group select-none relative ${
                        selectedItemId === item.id
                          ? 'bg-[#12100d] border border-gold ring-1 ring-gold/30 scale-[1.02] -translate-y-1 shadow-2xl shadow-[#C29F68]/20'
                          : 'bg-[#090909] border border-neutral-900 hover:border-gold/40 hover:scale-[1.015] hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#C29F68]/10 hover:bg-[#0c0c0c]'
                      }`}
                    >
                      {item.isPopular && (
                        <span className="absolute top-4 right-4 text-[9px] font-mono tracking-widest uppercase text-gold bg-black/85 px-2.5 py-1 border border-[#cbbba0]/20 flex items-center gap-1 z-10">
                          <Flame size={10} className="fill-gold text-gold animate-pulse" />{' '}
                          {language === 'pl' ? 'Popularne' : 'Popular'}
                        </span>
                      )}

                      <div>
                        {item.image && (
                          <div className="w-full h-44 mb-4 overflow-hidden border border-neutral-850 bg-neutral-950 relative group-hover:border-gold/30 transition-colors">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}
                        <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#8C8476]">
                          {getLocalizedCategory(item.category, language)}
                        </span>

                        <div className="flex justify-between items-baseline gap-4 mt-3">
                          <h4
                            className={`text-lg md:text-xl font-serif tracking-tight leading-tight uppercase font-medium transition-colors ${
                              selectedItemId === item.id
                                ? 'text-gold'
                                : 'text-cream group-hover:text-gold'
                            }`}
                          >
                            {item.name}
                          </h4>
                          <div className="flex-grow border-b border-dotted border-neutral-800 mx-2" />
                          <div className="shrink-0 flex flex-col items-end gap-1">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-gold font-mono font-medium text-sm md:text-base tracking-wide">
                                {item.price} ZŁ
                              </span>
                              {item.priceLabel && (
                                <span className="text-[9px] text-neutral-500 font-mono uppercase tracking-[0.1em]">
                                  / {item.priceLabel}
                                </span>
                              )}
                            </div>
                            {item.price2 && (
                              <div className="flex items-baseline gap-1.5 opacity-70">
                                <span className="text-gold font-mono font-medium text-xs md:text-sm tracking-wide">
                                  {item.price2} ZŁ
                                </span>
                                {item.price2Label && (
                                  <span className="text-[9px] text-neutral-500 font-mono uppercase tracking-[0.1em]">
                                    / {item.price2Label}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        <p className="text-xs text-neutral-400 font-sans leading-relaxed mt-3">
                          {item.description}
                        </p>
                      </div>

                      <div
                        className={`pt-4 mt-6 border-t border-neutral-900 flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-wider transition-colors ${
                          selectedItemId === item.id
                            ? 'text-gold'
                            : 'text-[#8C8476] group-hover:text-gold'
                        }`}
                      >
                        <Info
                          size={11}
                          className={
                            selectedItemId === item.id
                              ? 'text-gold'
                              : 'text-neutral-500 group-hover:text-gold'
                          }
                        />{' '}
                        {language === 'pl' ? 'Szczegóły' : 'Details'}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>

        {/* -------------------- FLOATING OVERLAY DRAWER -------------------- */}
        <AnimatePresence>
          {selectedItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/85 backdrop-blur-xs">
              <div
                className="absolute inset-0 cursor-pointer"
                onClick={() => setSelectedItemId(null)}
              />

              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="relative w-full max-w-lg h-full bg-[#0a0a0a] border-l border-neutral-850 p-8 flex flex-col justify-between overflow-y-auto z-10 text-[#F4F0EA]"
              >
                <div>
                  <div className="absolute top-2 right-2 text-neutral-850/60 font-serif font-extrabold text-9xl select-none pointer-events-none tracking-tighter">
                    37
                  </div>

                  <div className="flex items-center justify-between border-b border-neutral-900 pb-5 mb-8">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-mono tracking-widest text-gold uppercase">
                        {getLocalizedCategory(selectedItem.category, language)}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-serif text-cream tracking-tight font-medium uppercase">
                        {selectedItem.name}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedItemId(null)}
                      aria-label={language === 'pl' ? 'Zamknij' : 'Close'}
                      className="p-2 border border-neutral-800 rounded-none text-neutral-400 hover:text-white cursor-pointer transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  {selectedItem.image && (
                    <div className="w-full h-56 mb-8 overflow-hidden border border-neutral-850 bg-neutral-950 relative animate-fadeIn">
                      <img
                        src={selectedItem.image}
                        alt={selectedItem.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  <div className="flex justify-between items-center py-4 px-5 bg-neutral-950 border border-neutral-900 mb-8 rounded-none">
                    <span className="text-xs uppercase font-mono tracking-widest text-[#8C8476]">
                      {language === 'pl' ? 'Cena' : 'Price'}
                    </span>
                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-gold font-mono text-xl font-semibold tracking-wide">
                          {selectedItem.price} ZŁ
                        </span>
                        {selectedItem.priceLabel && (
                          <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest">
                            / {selectedItem.priceLabel}
                          </span>
                        )}
                      </div>
                      {selectedItem.price2 && (
                        <div className="flex items-baseline gap-2 opacity-70">
                          <span className="text-gold font-mono text-base font-semibold tracking-wide">
                            {selectedItem.price2} ZŁ
                          </span>
                          {selectedItem.price2Label && (
                            <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest">
                              / {selectedItem.price2Label}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 mb-2">
                      {language === 'pl' ? 'Opis' : 'Description'}
                    </h4>
                    <p className="text-sm text-neutral-300 font-sans leading-relaxed">
                      {selectedItem.description}
                    </p>
                  </div>

                  {selectedItem.ingredients && selectedItem.ingredients.length > 0 && (
                    <div className="mb-8">
                      <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 mb-3">
                        {language === 'pl' ? 'Składniki' : 'Ingredients'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedItem.ingredients.map((ing) => (
                          <span
                            key={ing}
                            className="px-3 py-1.5 bg-neutral-900 border border-neutral-850 text-[11px] text-neutral-300 font-sans uppercase tracking-wider"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-neutral-900 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                  <span className="uppercase text-gold tracking-widest">
                    KRAKÓW · UL. JÓZEFA DIETLA 37
                  </span>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
