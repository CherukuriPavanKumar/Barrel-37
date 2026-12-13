import { MenuItem, Language } from '../types';

export interface LocalizedMenuItem {
  name: string;
  description: string;
  ingredients: string[];
  sensoryNotes?: string;
  priceLabel?: string;
  price2Label?: string;
}

export const CATEGORY_LABELS: Record<Language, Record<MenuItem['category'], string>> = {
  en: {
    whiskey: 'WHISKEY',
    cocktail: 'COCKTAILS',
    house_signature: 'HOUSE SIGNATURES',
    spritz: 'SPRITZ',
    sour: 'SOURS',
    rum: 'RUM',
    tequila: 'TEQUILA',
    gin: 'GIN',
    shot: 'SHOTS',
    shots_set: 'SHOTS SET',
    vodka: 'VODKA',
    mocktail: 'MOCKTAILS',
    beer: 'BEER',
    soft_drink: 'SOFT DRINKS',
    burger: 'SIGNATURE BURGERS',
    chicken_wings: 'CHICKEN & WINGS',
    combo: 'BARREL COMBOS',
    appetizer: 'APPETIZERS',
    side: 'SIDES',
  },
  pl: {
    whiskey: 'WHISKY',
    cocktail: 'KOKTAJLE',
    house_signature: 'AUTORSKIE KOKTAJLE',
    spritz: 'SPRITZ',
    sour: 'SOUR',
    rum: 'RUM',
    tequila: 'TEQUILA',
    gin: 'GIN',
    shot: 'SHOTY',
    shots_set: 'ZESTAWY SHOTÓW',
    vodka: 'WÓDKA',
    mocktail: 'KOKTAJLE BEZALKOHOLOWE',
    beer: 'PIWO',
    soft_drink: 'NAPOJE BEZALKOHOLOWE',
    burger: 'BURGERY',
    chicken_wings: 'KURCZAK I SKRZYDEŁKA',
    combo: 'ZESTAWY BARREL',
    appetizer: 'PRZYSTAWKI',
    side: 'DODATKI',
  },
};

export function getLocalizedCategory(category: MenuItem['category'], language: Language): string {
  return CATEGORY_LABELS[language][category] || category.replace(/_/g, ' ').toUpperCase();
}

export const POLISH_MENU_ITEMS: Record<string, LocalizedMenuItem> = {
  // --- WHISKEY ---
  'w-1': {
    name: 'Royal Salute',
    description: 'Najwyższej klasy szkocka whisky mieszana.',
    ingredients: [],
  },
  'w-2': {
    name: 'Johnny Walker Blue Label',
    description: 'Niezrównane arcydzieło w swojej klasie.',
    ingredients: [],
  },
  'w-3': {
    name: 'Johnny Walker Red Label',
    description: 'Najpopularniejsza szkocka whisky na świecie.',
    ingredients: [],
  },
  'w-4': {
    name: 'Johnny Walker Black Label',
    description: 'Prawdziwa ikona wśród whisky.',
    ingredients: [],
  },
  'w-5': {
    name: 'Chivas Regal 12-letnia',
    description: 'Gładka, bogata i szlachetna.',
    ingredients: [],
  },
  'w-6': {
    name: 'Chivas Regal XV',
    description: 'Dojrzewająca przez 15 lat.',
    ingredients: [],
  },
  'w-7': {
    name: "Grant's",
    description: 'Szkocka whisky mieszana dojrzewająca w trzech rodzajach beczek.',
    ingredients: [],
  },
  'w-8': {
    name: "Jack Daniel's",
    description: 'Amerykańska Tennessee whiskey.',
    ingredients: [],
  },
  'w-9': {
    name: "Ballantine's",
    description: 'Klasyczna szkocka whisky mieszana.',
    ingredients: [],
  },
  'w-10': {
    name: 'Jameson',
    description: 'Irlandzka whiskey.',
    ingredients: [],
  },
  'w-11': {
    name: 'Tullamore D.E.W.',
    description: 'Oryginalna, potrójnie destylowana irlandzka whiskey.',
    ingredients: [],
  },
  'w-12': {
    name: 'Glenfiddich 12-letnia',
    description: 'Szkocka whisky typu single malt.',
    ingredients: [],
  },

  // --- COCKTAILS ---
  'c-1': {
    name: 'Mojito',
    description: 'Klasyczny, orzeźwiający koktajl.',
    ingredients: ['Biały rum', 'Świeża mięta', 'Sok z limonki', 'Woda gazowana', 'Lód'],
  },
  'c-2': {
    name: 'Pornstar Martini Klasyczne',
    description: 'Owocowy i słodki.',
    ingredients: ['Wódka waniliowa', 'Sok z cytryny', 'Purée z marakui'],
  },
  'c-3': {
    name: 'Margarita Klasyczna',
    description: 'Klasyczny koktajl meksykański.',
    ingredients: ['Tequila', 'Cointreau', 'Sok z limonki'],
  },
  'c-4': {
    name: 'Margarita Pikantna',
    description: 'Klasyczna Margarita z pikantnym akcentem.',
    ingredients: ['Tequila', 'Cointreau', 'Sok z limonki', 'Tabasco'],
  },
  'c-5': {
    name: 'Jägerbomb',
    description: 'Imprezowy klasyk.',
    ingredients: ['Jägermeister', 'Napój energetyczny'],
  },
  'c-6': {
    name: 'Long Island',
    description: 'Mocny i klasyczny koktajl.',
    ingredients: ['Wódka', 'Gin', 'Biały rum', 'Tequila', 'Triple Sec', 'Sok z cytryny', 'Syrop cukrowy'],
  },

  // --- HOUSE SIGNATURES ---
  'hs-1': {
    name: 'Velvet Venom',
    description: 'Autorski koktajl domu.',
    ingredients: ['Wódka', 'Likier Blue Curaçao', 'Sok z limonki', 'Syrop waniliowy', 'Purée z marakui'],
  },
  'hs-2': {
    name: 'Barrel Special',
    description: 'Nasza specjalność.',
    ingredients: ['Ciemny rum', 'Triple Sec', 'Purée z marakui', 'Sour mix', 'Syrop Blue Curaçao'],
  },
  'hs-3': {
    name: 'F**k You',
    description: 'Mocna autorska kompozycja.',
    ingredients: ['Whiskey', 'Jägermeister', 'Cola'],
  },
  'hs-4': {
    name: 'Adios, MotherF**ker',
    description: 'Niebieski i wyrazisty.',
    ingredients: ['Wódka', 'Gin', 'Biały rum', 'Tequila', 'Blue Curaçao', 'Sok z cytryny', 'Syrop cukrowy', 'Sprite'],
  },

  // --- SPRITZ ---
  'sp-1': {
    name: 'Aperol Spritz',
    description: 'Klasyczny włoski aperitif.',
    ingredients: ['Aperol', 'Prosecco', 'Woda gazowana'],
  },
  'sp-2': {
    name: 'Campari Spritz',
    description: 'Wytrawny, gorzkawy i orzeźwiający.',
    ingredients: ['Campari', 'Prosecco', 'Woda gazowana'],
  },
  'sp-3': {
    name: 'Spritz z Marakują',
    description: 'Owocowy spritz.',
    ingredients: ['Purée z marakui', 'Prosecco'],
  },
  'sp-4': {
    name: 'Truskawkowy Spritz',
    description: 'Słodki i orzeźwiający.',
    ingredients: ['Campari', 'Purée truskawkowe', 'Mięta', 'Prosecco'],
  },
  'sp-5': {
    name: 'Hugo',
    description: 'Kwiatowy i świeży.',
    ingredients: ['Syrop z czarnego bzu', 'Sok z limonki', 'Prosecco'],
  },

  // --- SOURS ---
  'so-1': {
    name: 'Wódka Sour',
    description: 'Klasyczny sour na bazie wódki.',
    ingredients: ['Wódka', 'Sok z cytryny', 'Syrop cukrowy', 'Kropla Angostury', 'Białko jaja'],
  },
  'so-2': {
    name: 'Whisky Sour',
    description: 'Ponadczasowy klasyk.',
    ingredients: ['Whiskey', 'Sok z cytryny', 'Syrop cukrowy', 'Kropla Angostury', 'Białko jaja'],
  },
  'so-3': {
    name: 'Amaretto Sour',
    description: 'Słodko-kwaśny koktajl migdałowy.',
    ingredients: ['Amaretto', 'Sok z cytryny', 'Syrop cukrowy', 'Kropla Angostury', 'Białko jaja'],
  },

  // --- RUM ---
  'r-1': {
    name: 'Bacardi',
    description: 'Klasyczny biały rum.',
    ingredients: [],
  },
  'r-2': {
    name: 'Havana',
    description: 'Kubański rum.',
    ingredients: [],
  },
  'r-3': {
    name: 'Kraken',
    description: 'Przyprawiany czarny rum.',
    ingredients: [],
  },

  // --- TEQUILA ---
  't-1': {
    name: 'Olmeca',
    description: 'Tequila wysokiej klasy.',
    ingredients: [],
  },
  't-2': {
    name: 'Cuervo',
    description: 'Złota tequila.',
    ingredients: [],
  },

  // --- GIN ---
  'g-1': {
    name: 'Bombay Sapphire',
    description: 'Wytrawny gin premium.',
    ingredients: [],
  },
  'g-2': {
    name: "Hendrick's",
    description: 'Szkocki gin.',
    ingredients: [],
  },
  'g-3': {
    name: "Gordon's",
    description: 'Klasyczny London Dry Gin.',
    ingredients: [],
  },

  // --- SHOTS ---
  'sh-1': {
    name: 'Baby Guinness',
    description: 'Słodki warstwowy shot.',
    ingredients: ['Kahlua', "Bailey's"],
  },
  'sh-2': {
    name: 'Sambuca',
    description: 'Likier o smaku anyżowym.',
    ingredients: ['Sambuca', 'Ziarna kawy'],
  },
  'sh-3': {
    name: 'Jager Zombie Brain',
    description: 'Efektowny i mocny shot.',
    ingredients: ['Likier brzoskwiniowy', 'Jägermeister', "Bailey's", 'Grenadyna'],
  },
  'sh-4': {
    name: 'Vanilla Zombie Brain',
    description: 'Słodki warstwowy shot.',
    ingredients: ['Likier brzoskwiniowy', 'Wódka waniliowa', "Bailey's", 'Grenadyna'],
  },
  'sh-5': {
    name: 'B-52',
    description: 'Klasyczny warstwowy shot.',
    ingredients: ['Kahlua', "Bailey's", 'Cointreau'],
  },
  'sh-6': {
    name: 'Alien Brain',
    description: 'Kolorowy shot warstwowy.',
    ingredients: ['Likier brzoskwiniowy', 'Blue Curaçao', "Bailey's", 'Grenadyna'],
  },

  // --- SHOTS SET ---
  'shs-1': {
    name: 'Kamikadze',
    description: 'Wódka, Blue Curaçao, sok z cytryny.',
    ingredients: ['Wódka', 'Blue Curaçao', 'Sok z cytryny'],
    priceLabel: '4 shoty',
    price2Label: '6 shotów',
  },
  'shs-2': {
    name: 'Lavender Drop',
    description: 'Gin, syrop lawendowy, sok z cytryny, syrop cukrowy.',
    ingredients: ['Gin', 'Syrop lawendowy', 'Sok z cytryny', 'Syrop cukrowy'],
    priceLabel: '4 shoty',
    price2Label: '6 shotów',
  },
  'shs-3': {
    name: 'Fiery Mango',
    description: 'Tequila, purée z marakui, Cointreau, Tabasco.',
    ingredients: ['Tequila', 'Purée z marakui', 'Cointreau', 'Tabasco'],
    priceLabel: '4 shoty',
    price2Label: '6 shotów',
  },

  // --- VODKA ---
  'v-1': {
    name: 'Finlandia',
    description: 'Fińska wódka premium.',
    ingredients: [],
  },
  'v-2': {
    name: 'Absolut',
    description: 'Szwedzka wódka.',
    ingredients: [],
  },
  'v-3': {
    name: 'Belvedere',
    description: 'Luksusowa polska wódka.',
    ingredients: [],
  },
  'v-4': {
    name: 'Grey Goose',
    description: 'Francuska wódka luksusowa.',
    ingredients: [],
  },

  // --- MOCKTAILS ---
  'm-1': {
    name: 'Mojito Bezalkoholowe',
    description: 'Orzeźwiający koktajl bezalkoholowy.',
    ingredients: ['Limonka', 'Świeża mięta', 'Woda gazowana'],
  },
  'm-2': {
    name: 'Martini z Marakują (0%)',
    description: 'Owocowy koktajl bezalkoholowy.',
    ingredients: ['Zielona herbata', 'Purée z marakui', 'Sok z cytryny'],
  },
  'm-3': {
    name: 'Bitter Spritz (0%)',
    description: 'Wytrawny koktajl bezalkoholowy.',
    ingredients: ['Syrop bitter', 'Tonik'],
  },

  // --- BEER ---
  'b-1': {
    name: 'Budweiser (Lane)',
    description: 'Klasyczne piwo lane.',
    ingredients: [],
  },
  'b-2': {
    name: 'Stella Artois (Lane)',
    description: 'Piwo lane premium.',
    ingredients: [],
  },
  'b-3': {
    name: 'Hoegaarden (Lane)',
    description: 'Pszeniczne piwo lane.',
    ingredients: [],
  },
  'b-4': {
    name: 'Corona Extra',
    description: 'Piwo butelkowe.',
    ingredients: [],
  },
  'b-5': {
    name: 'Corona Cero 0%',
    description: 'Bezalkoholowe piwo butelkowe.',
    ingredients: [],
  },
  'b-6': {
    name: 'Leffe Blonde',
    description: 'Belgijskie piwo butelkowe.',
    ingredients: [],
  },
  'b-7': {
    name: 'Franziskaner Weissbier',
    description: 'Pszeniczne piwo butelkowe.',
    ingredients: [],
  },
  'b-8': {
    name: 'Wiaderko Corona Extra',
    description: 'Kup 5, a 1 otrzymasz gratis.',
    ingredients: [],
  },

  // --- SOFT DRINKS ---
  'sd-1': {
    name: 'Cola / Cola Zero',
    description: 'Orzeźwiający napój gazowany.',
    ingredients: [],
  },
  'sd-2': {
    name: 'Sprite',
    description: 'Napój cytrynowo-limonkowy.',
    ingredients: [],
  },
  'sd-3': {
    name: 'Red Bull',
    description: 'Napój energetyczny.',
    ingredients: [],
  },
  'sd-4': {
    name: 'Schweppes',
    description: 'Tonik.',
    ingredients: [],
  },
  'sd-5': {
    name: 'Woda',
    description: 'Woda niegazowana lub gazowana.',
    ingredients: [],
  },

  // --- SIGNATURE BURGERS (FOOD) ---
  'fb-1': {
    name: 'Burger Barrel BBQ',
    description:
      'Burger wołowy 180 g w maślanej bułce brioche z podwójnym serem Cheddar, chrupiącym bekonem, sałatą rzymską, pomidorem, czerwoną cebulą, wędzonym majonezem i naszym autorskim sosem Barrel BBQ. Podawany z frytkami, surówką coleslaw i ketchupem.',
    ingredients: [
      'kotlet wołowy 180 g',
      'bułka brioche',
      'podwójny Cheddar',
      'chrupiący bekon',
      'sałata rzymska',
      'pomidor',
      'czerwona cebula',
      'wędzony majonez',
      'sos Barrel BBQ',
    ],
  },
  'fb-2': {
    name: 'Podwójny Burger Smash z Serem',
    description:
      '2 x 90 g rozbijanych kotletów wołowych (smash), bułka brioche, ser Cheddar, czerwona cebula, sałata rzymska i nasz sos Barrel Special. Podawany z frytkami, surówką coleslaw i ketchupem.',
    ingredients: [
      '2 x 90 g wołowiny smash',
      'bułka brioche',
      'ser Cheddar',
      'czerwona cebula',
      'sałata rzymska',
      'sos Barrel Special',
    ],
  },
  'fb-3': {
    name: 'Klasyczny Burger z Serem',
    description:
      'Burger wołowy 180 g z podwójnym serem Cheddar, sałatą rzymską, pomidorem, czerwoną cebulą i piklowanym ogórkiem, podawany w bułce brioche z ketchupem. W zestawie z frytkami, surówką coleslaw i ketchupem.',
    ingredients: [
      'kotlet wołowy 180 g',
      'podwójny Cheddar',
      'sałata rzymska',
      'pomidor',
      'czerwona cebula',
      'ogórek konserwowy',
      'bułka brioche',
      'ketchup',
    ],
  },
  'fb-4': {
    name: 'Burger z Serem Halloumi',
    description:
      'Grillowany ser halloumi z grillowanym burakiem, rukolą, majonezem pietruszkowym, grillowanymi pieczarkami i salsą, podawany w bułce brioche. W zestawie z frytkami, surówką coleslaw i ketchupem.',
    ingredients: [
      'grillowany ser halloumi',
      'grillowany burak',
      'rukola',
      'majonez pietruszkowy',
      'grillowane pieczarki',
      'salsa',
      'bułka brioche',
    ],
  },
  'fb-5': {
    name: 'Pikantny Burger z Kurczakiem Barrel',
    description:
      'Grillowany kurczak z roztopionym serem Gouda, czerwoną cebulą, sałatą rzymską, papryczkami jalapeño i wędzonym majonezem, podawany w bułce brioche. W zestawie z frytkami, surówką coleslaw i ketchupem.',
    ingredients: [
      'grillowany kurczak',
      'roztopiona Gouda',
      'czerwona cebula',
      'sałata rzymska',
      'jalapeño',
      'wędzony majonez',
      'bułka brioche',
    ],
  },

  // --- CHICKEN & WINGS (FOOD) ---
  'fc-1': {
    name: 'Skrzydełka Buffalo (8 szt.)',
    description:
      'Skrzydełka z kurczaka w sosie Buffalo wykończone świeżą kolendrą. Podawane ze słupkami marchewki i selera naciowego oraz sosem z sera pleśniowego.',
    ingredients: [
      'skrzydełka z kurczaka',
      'sos Buffalo',
      'kolendra',
      'słupki marchewki i selera',
      'sos z sera pleśniowego',
    ],
  },
  'fc-2': {
    name: 'Skrzydełka BBQ (8 szt.)',
    description:
      'Skrzydełka z kurczaka w sosie BBQ posypane dymką i prażonym sezamem. Podawane ze słupkami marchewki i selera naciowego oraz sosem z sera pleśniowego.',
    ingredients: [
      'skrzydełka z kurczaka',
      'sos BBQ',
      'szczypiorek',
      'prażony sezam',
      'słupki marchewki i selera',
      'sos z sera pleśniowego',
    ],
  },
  'fc-3': {
    name: 'Skrzydełka Miodowo-Musztardowe (8 szt.)',
    description:
      'Skrzydełka z kurczaka w sosie miodowo-musztardowym. Podawane ze słupkami marchewki i selera naciowego oraz sosem z sera pleśniowego.',
    ingredients: [
      'skrzydełka z kurczaka',
      'sos miodowo-musztardowy',
      'słupki marchewki i selera',
      'sos z sera pleśniowego',
    ],
  },
  'fc-4': {
    name: 'Polędwiczki z Kurczaka z Frytkami (5 szt.)',
    description:
      'Chrupiące polędwiczki z kurczaka w panierce z płatków kukurydzianych, podawane z frytkami i sosem miodowo-musztardowym.',
    ingredients: ['chrupiące polędwiczki z kurczaka', 'frytki', 'sos miodowo-musztardowy'],
  },

  // --- BARREL COMBOS (FOOD) ---
  'fco-1': {
    name: 'Zestaw z Kurczakiem',
    description: '3 skrzydełka, 3 polędwiczki z kurczaka, frytki oraz sos z sera pleśniowego.',
    ingredients: ['3 skrzydełka', '3 polędwiczki z kurczaka', 'frytki', 'sos z sera pleśniowego'],
  },
  'fco-2': {
    name: 'Mały Zestaw z Kurczakiem',
    description:
      '3 skrzydełka Buffalo, 3 skrzydełka Barrel BBQ, 3 skrzydełka miodowo-musztardowe, 3 polędwiczki, frytki, 2 sosy z sera pleśniowego i sos miodowo-musztardowy.',
    ingredients: [
      '3 skrzydełka Buffalo',
      '3 skrzydełka Barrel BBQ',
      '3 skrzydełka miodowo-musztardowe',
      '3 polędwiczki',
      'frytki',
      '2 sosy z sera pleśniowego',
      'sos miodowo-musztardowy',
    ],
  },
  'fco-3': {
    name: 'Zestaw Przekąsek Barrel',
    description:
      '6 paluszków mozzarella, 6 serowych nuggetsów z jalapeño, frytki z batatów, 6 krążków cebulowych, sos Barrel Special oraz 2 sosy chipotle mayo.',
    ingredients: [
      '6 paluszków mozzarella',
      '6 nuggetsów z jalapeño i serem',
      'frytki z batatów',
      '6 krążków cebulowych',
      'sos Barrel Special',
      '2 sosy chipotle mayo',
    ],
  },
  'fco-4': {
    name: 'Duży Zestaw z Kurczakiem Barrel',
    description:
      '6 skrzydełek Buffalo, 6 skrzydełek Barrel BBQ, 6 skrzydełek miodowo-musztardowych, frytki, 2 sosy z sera pleśniowego i sos Barrel Special.',
    ingredients: [
      '6 skrzydełek Buffalo',
      '6 skrzydełek Barrel BBQ',
      '6 skrzydełek miodowo-musztardowych',
      'frytki',
      '2 sosy z sera pleśniowego',
      'sos Barrel Special',
    ],
  },

  // --- APPETIZERS (FOOD) ---
  'fa-1': {
    name: 'Nuggetsy z Kurczaka (8 szt.)',
    description: 'Chrupiące nuggetsy z kurczaka podawane z sosem chipotle mayo.',
    ingredients: ['chrupiące nuggetsy z kurczaka', 'chipotle mayo'],
  },
  'fa-2': {
    name: 'Paluszki Mozzarella (8 szt.)',
    description: 'Chrupiące paluszki z sera mozzarella podawane z sosem chipotle mayo.',
    ingredients: ['chrupiące paluszki mozzarella', 'chipotle mayo'],
  },
  'fa-3': {
    name: 'Serowe Nuggetsy z Jalapeño (8 szt.)',
    description: 'Chrupiące serowe nuggetsy z papryczką jalapeño podawane z sosem chipotle mayo.',
    ingredients: ['chrupiące serowe nuggetsy z jalapeño', 'chipotle mayo'],
  },
  'fa-4': {
    name: 'Nachosy z Serem',
    description:
      'Chrupiące nachosy zapiekane z tartym serem Gouda, czerwoną cebulą i świeżą kolendrą, podawane z limonką.',
    ingredients: ['chrupiące nachosy', 'tarta Gouda', 'czerwona cebula', 'świeża kolendra', 'limonka'],
  },
  'fa-5': {
    name: 'Krążki Cebulowe (10 szt.)',
    description: 'Chrupiące krążki cebulowe podawane z sosem chipotle mayo.',
    ingredients: ['chrupiące krążki cebulowe', 'chipotle mayo'],
  },
  'fa-6': {
    name: 'Chilli con Carne',
    description:
      'Mielona wołowina duszona z czerwoną fasolą i pomidorami, z serem, kwaśną śmietaną, świeżą kolendrą i marynowanym chilli, podawana z chrupiącymi nachosami.',
    ingredients: [
      'mielona wołowina',
      'czerwona fasola',
      'pomidory',
      'ser',
      'kwaśna śmietana',
      'świeża kolendra',
      'marynowane chilli',
      'chrupiące nachosy',
    ],
  },

  // --- SIDES (FOOD) ---
  'fs-1': {
    name: 'Frytki',
    description: 'Chrupiące frytki podawane z ketchupem.',
    ingredients: ['chrupiące frytki', 'ketchup'],
  },
  'fs-2': {
    name: 'Frytki z Batatów',
    description: 'Chrupiące frytki z batatów podawane z sosem chipotle mayo.',
    ingredients: ['chrupiące frytki z batatów', 'chipotle mayo'],
  },
  'fs-3': {
    name: 'Frytki Zapiekane Barrel',
    description:
      'Chrupiące frytki z serem, chrupiącym bekonem, papryczkami jalapeño i szczypiorkiem, wykończone naszym sosem Barrel BBQ.',
    ingredients: ['chrupiące frytki', 'ser', 'chrupiący bekon', 'jalapeño', 'szczypiorek', 'sos Barrel BBQ'],
  },
  'fs-4': {
    name: 'Krążki Jalapeño',
    description: 'Chrupiące panierowane krążki jalapeño podawane z sosem z sera pleśniowego.',
    ingredients: ['chrupiące krążki jalapeño w panierce', 'sos z sera pleśniowego'],
  },
  'fs-5': {
    name: 'Surówka Coleslaw Barrel',
    description: 'Nasza domowa surówka coleslaw z białej kapusty.',
    ingredients: ['surówka coleslaw z białej kapusty'],
  },
};

export function getLocalizedItem(item: MenuItem, language: Language): MenuItem {
  if (language === 'en') return item;

  const localized = POLISH_MENU_ITEMS[item.id];
  if (!localized) return item;

  return {
    ...item,
    name: localized.name,
    description: localized.description,
    ingredients: localized.ingredients,
    sensoryNotes: localized.sensoryNotes || item.sensoryNotes,
    priceLabel: localized.priceLabel || item.priceLabel,
    price2Label: localized.price2Label || item.price2Label,
  };
}
