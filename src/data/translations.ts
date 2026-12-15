export type Language = 'en' | 'pl';

export interface TranslationDict {
  // Navigation
  home: string;
  menu: string;
  findUs: string;
  bookTable: string;
  skipContent: string;
  brandSub: string;

  // Hero Section
  heroPreTitle: string;
  heroTitle1: string;
  heroTitle2: string;
  heroTitle3: string;
  heroDesc: string;
  btnMenu: string;
  btnBook: string;

  // Menu Section
  cellarPreTitle: string;
  cellarTitle: string;
  cellarDesc: string;

  // Gallery Section
  galleryTitle: string;

  // Find Us
  findPreTitle: string;
  findTitle: string;
  findTitleItalic: string;
  findAboutShort: string;
  findAddressLbl: string;
  findAddressVal: string;
  findHoursLbl: string;
  findHoursMonThu: string;
  findHoursFriSat: string;
  findReservationsLbl: string;
  findReservationsVal: string;
  findEmailLbl: string;
  findEmailVal: string;
  findGoogleReviewsBtn: string;
  findWhatsappBtn: string;
  findEmailBtn: string;
  findBookBtn: string;
  followHeading: string;
  followSubtext: string;
  followUsLabel: string;
  facebookLabel: string;
  facebookDesc: string;
  instagramLabel: string;
  instagramDesc: string;
  googleReviewsLabel: string;
  googleReviewsDesc: string;
  googleReviewsShort: string;

  // Reservations Form
  resTitlePre: string;
  resTitle: string;
  resTitleItalic: string;
  resSubNotice: string;
  resLabelName: string;
  resNamePlaceholder: string;
  resLabelPhone: string;
  resPhonePlaceholder: string;
  resLabelEmail: string;
  resEmailPlaceholder: string;
  resLabelGuests: string;
  resGuestsPlaceholder: string;
  resLabelDate: string;
  resLabelHour: string;
  resHourPlaceholder: string;
  resLabelRequests: string;
  resRequestsPlaceholder: string;
  resRequiredNotice: string;
  resBtnSubmit: string;
  resOrCall: string;

  // Success screen
  resSuccessTitle: string;
  resSuccessSub: string;
  resSuccessCode: string;
  resSuccessName: string;
  resSuccessPhone: string;
  resSuccessGuests: string;
  resSuccessDate: string;
  resSuccessTime: string;
  resSuccessEmail: string;
  resSuccessNotice: string;
  btnBack: string;

  // Additional dynamic properties
  location: string;
  openingHours: string;
  resPre: string;
  resDesc: string;
  resTransmitting: string;
  resGuestsUnit: string;
  resGuestsUnitPlural: string;
  resPlaceholderRequests: string;
  resNotice: string;
  resSuccessPre: string;
  resCode: string;
  resSpecialDirective: string;
  resBackBtn: string;
  resWhatsappSendBtn: string;
  resEmailSendBtn: string;
  resChooseContactHeading: string;
  resWhatsappInstruction: string;
  resWhatsappOptionalNote: string;
  resFallbackHeading: string;
  resFallbackDesc: string;
  resFallbackRetryBtn: string;
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    home: 'Home',
    menu: 'Menu',
    findUs: 'Find Us',
    bookTable: 'Reservations',
    skipContent: 'Skip to content',
    brandSub: 'BAR AND KITCHEN',

    heroPreTitle: 'ul. Józefa Dietla 37 · Kraków',
    heroTitle1: 'Bar and Kitchen',
    heroTitle2: 'BARREL 37',
    heroTitle3: 'Premium Bar & Kitchen · Kraków Kazimierz',
    heroDesc: 'Burgers, wings, cocktails, and selected spirits at ul. Józefa Dietla 37 in Kraków.',
    btnMenu: 'Explore Menu',
    btnBook: 'Reservations',

    cellarPreTitle: 'Barrel 37 Bar and Kitchen',
    cellarTitle: 'Menu',
    cellarDesc: 'Select a category below and click any item to view full details and ingredients.',

    galleryTitle: 'Gallery',

    findPreTitle: 'Kraków · Kazimierz',
    findTitle: 'Find',
    findTitleItalic: 'Us',
    findAboutShort:
      'Barrel 37 Bar and Kitchen is a bar and kitchen located at ul. Józefa Dietla 37 in Kraków, serving burgers, wings, sharing platters, cocktails, and selected spirits.',
    findAddressLbl: 'Address',
    findAddressVal: 'ul. Józefa Dietla 37, 31-062 Kraków',
    findHoursLbl: 'Opening Hours',
    findHoursMonThu: 'Monday: Closed',
    findHoursFriSat: 'Tuesday – Sunday · 12:00 – 00:00',
    findReservationsLbl: 'Phone / WhatsApp',
    findReservationsVal: '+48 500 458 966',
    findEmailLbl: 'E-mail',
    findEmailVal: 'joinusbarrel37@gmail.com',
    findGoogleReviewsBtn: 'Read Our Google Reviews',
    findWhatsappBtn: 'WhatsApp',
    findEmailBtn: 'Email Us',
    findBookBtn: 'Reserve a Table',
    followHeading: 'Follow Barrel 37',
    followSubtext: 'Stay connected with Barrel 37 and discover our latest updates.',
    followUsLabel: 'Follow Us',
    facebookLabel: 'Facebook',
    facebookDesc: 'Visit us on Facebook',
    instagramLabel: 'Instagram',
    instagramDesc: 'Follow us on Instagram',
    googleReviewsLabel: 'Google Reviews',
    googleReviewsDesc: 'Read Reviews · Share Your Experience',
    googleReviewsShort: 'Read Reviews',

    resTitlePre: 'Reservations',
    resTitle: 'Reserve a',
    resTitleItalic: 'Table',
    resSubNotice: 'Walk-ins welcome · Reservations recommended on weekends',
    resLabelName: 'Full Name *',
    resNamePlaceholder: 'E.g., John Smith',
    resLabelPhone: 'Phone *',
    resPhonePlaceholder: '+48 XXX XXX XXX',
    resLabelEmail: 'E-mail',
    resEmailPlaceholder: 'you@example.com',
    resLabelGuests: 'Number of Guests *',
    resGuestsPlaceholder: 'Choose capacity',
    resLabelDate: 'Date *',
    resLabelHour: 'Preferred Hour *',
    resHourPlaceholder: 'Select time slot',
    resLabelRequests: 'Special Requests',
    resRequestsPlaceholder: 'Dietary preferences, seating request...',
    resRequiredNotice: '* Required fields. We will confirm via phone or WhatsApp.',
    resBtnSubmit: 'Send Reservation Request',
    resOrCall: 'Or call us:',

    resSuccessTitle: 'Your reservation request has been received',
    resSuccessSub:
      'Your details are saved. Choose how to send your request to our team so they can review and respond.',
    resSuccessCode: 'Request Reference',
    resSuccessName: 'Name',
    resSuccessPhone: 'Phone',
    resSuccessGuests: 'Guests',
    resSuccessDate: 'Date',
    resSuccessTime: 'Time',
    resSuccessEmail: 'Email',
    resSuccessNotice: 'Please note: we hold reservations for up to 15 minutes past the scheduled time.',
    btnBack: 'Reserve Again',

    location: 'Location',
    openingHours: 'Opening Hours',
    resPre: 'Reservations',
    resDesc: 'Book your table online or contact us at joinusbarrel37@gmail.com',
    resTransmitting: 'Confirming reservation...',
    resGuestsUnit: 'Guest',
    resGuestsUnitPlural: 'Guests',
    resPlaceholderRequests: 'Dietary preferences, seating request...',
    resNotice:
      'Our team will review your request and confirm availability. Reservations are held for 15 minutes past the scheduled arrival time.',
    resSuccessPre: 'Request Received',
    resCode: 'Request Reference',
    resSpecialDirective: 'Special Requests',
    resBackBtn: 'Reserve Another Table',
    resWhatsappSendBtn: 'Continue with WhatsApp',
    resEmailSendBtn: 'Send via Email',
    resChooseContactHeading: 'Choose how to contact us',
    resWhatsappInstruction:
      'Your details are saved. Choose either WhatsApp or Email below to send your request to our team.',
    resWhatsappOptionalNote:
      'Selecting WhatsApp or Email opens a prefilled draft so you only need to press Send. You may also wait for our team to review your saved request.',
    resFallbackHeading: "Let's complete your reservation",
    resFallbackDesc:
      'Online saving is temporarily unavailable, so your request has not been stored in our website database. Your details are ready below: send your reservation request directly via WhatsApp or Email and our team will get back to you.',
    resFallbackRetryBtn: 'Retry online submission',
  },
  pl: {
    home: 'Start',
    menu: 'Menu',
    findUs: 'Kontakt',
    bookTable: 'Rezerwacje',
    skipContent: 'Przejdź do treści',
    brandSub: 'BAR AND KITCHEN',

    heroPreTitle: 'ul. Józefa Dietla 37 · Kraków',
    heroTitle1: 'Bar and Kitchen',
    heroTitle2: 'BARREL 37',
    heroTitle3: 'Premium Bar & Kitchen · Kraków Kazimierz',
    heroDesc: 'Burgery, skrzydełka, koktajle oraz wyselekcjonowane alkohole przy ul. Józefa Dietla 37 w Krakowie.',
    btnMenu: 'Poznaj Menu',
    btnBook: 'Rezerwacje',

    cellarPreTitle: 'Barrel 37 Bar and Kitchen',
    cellarTitle: 'Menu',
    cellarDesc: 'Wybierz kategorię i kliknij wybraną pozycję, aby zobaczyć szczegóły oraz składniki.',

    galleryTitle: 'Galeria',

    findPreTitle: 'Kraków · Kazimierz',
    findTitle: 'Znajdź',
    findTitleItalic: 'Nas',
    findAboutShort:
      'Barrel 37 Bar and Kitchen to bar i kuchnia przy ul. Józefa Dietla 37 w Krakowie, serwujący burgery, skrzydełka, zestawy przekąsek, koktajle oraz wyselekcjonowane alkohole.',
    findAddressLbl: 'Adres',
    findAddressVal: 'ul. Józefa Dietla 37, 31-062 Kraków',
    findHoursLbl: 'Godziny Otwarcia',
    findHoursMonThu: 'Poniedziałek: Zamknięte',
    findHoursFriSat: 'Wtorek – Niedziela · 12:00 – 00:00',
    findReservationsLbl: 'Telefon / WhatsApp',
    findReservationsVal: '+48 500 458 966',
    findEmailLbl: 'E-mail',
    findEmailVal: 'joinusbarrel37@gmail.com',
    findGoogleReviewsBtn: 'Przeczytaj Opinie w Google',
    findWhatsappBtn: 'WhatsApp',
    findEmailBtn: 'Napisz E-mail',
    findBookBtn: 'Zarezerwuj Stolik',
    followHeading: 'Obserwuj Barrel 37',
    followSubtext: 'Bądź na bieżąco z nowościami i wydarzeniami w Barrel 37.',
    followUsLabel: 'Obserwuj nas',
    facebookLabel: 'Facebook',
    facebookDesc: 'Odwiedź nas na Facebooku',
    instagramLabel: 'Instagram',
    instagramDesc: 'Obserwuj nas na Instagramie',
    googleReviewsLabel: 'Opinie w Google',
    googleReviewsDesc: 'Zobacz opinie · Podziel się swoją opinią',
    googleReviewsShort: 'Zobacz opinie',

    resTitlePre: 'Rezerwacje',
    resTitle: 'Zarezerwuj',
    resTitleItalic: 'Stolik',
    resSubNotice: 'Goście bez rezerwacji mile widziani · W weekendy zalecana rezerwacja',
    resLabelName: 'Imię i Nazwisko *',
    resNamePlaceholder: 'np. Jan Kowalski',
    resLabelPhone: 'Telefon *',
    resPhonePlaceholder: '+48 XXX XXX XXX',
    resLabelEmail: 'Adres E-mail',
    resEmailPlaceholder: 'ty@example.pl',
    resLabelGuests: 'Liczba Osób *',
    resGuestsPlaceholder: 'Wybierz liczbę',
    resLabelDate: 'Data *',
    resLabelHour: 'Preferowana Godzina *',
    resHourPlaceholder: 'Wybierz godzinę',
    resLabelRequests: 'Specjalne Życzenia',
    resRequestsPlaceholder: 'Preferencje żywieniowe, wybór stolika...',
    resRequiredNotice: '* Pola wymagane. Rezerwację potwierdzimy telefonicznie lub przez WhatsApp.',
    resBtnSubmit: 'Wyślij prośbę o rezerwację',
    resOrCall: 'Lub zadzwoń:',

    resSuccessTitle: 'Twoja prośba o rezerwację została otrzymana',
    resSuccessSub:
      'Twoje dane zostały zapisane w systemie. Wybierz sposób wysłania prośby do naszego zespołu, abyśmy mogli ją rozpatrzyć i odpowiedzieć.',
    resSuccessCode: 'Numer Zgłoszenia',
    resSuccessName: 'Nazwisko',
    resSuccessPhone: 'Telefon',
    resSuccessGuests: 'Liczba Osób',
    resSuccessDate: 'Data',
    resSuccessTime: 'Godzina',
    resSuccessEmail: 'Email',
    resSuccessNotice: 'Uwaga: rezerwacje utrzymujemy do 15 minut po wyznaczonej godzinie.',
    btnBack: 'Zarezerwuj Kolejny',

    location: 'Lokalizacja',
    openingHours: 'Godziny Otwarcia',
    resPre: 'Rezerwacje',
    resDesc: 'Zarezerwuj stolik online lub napisz na adres: joinusbarrel37@gmail.com',
    resTransmitting: 'Zapisywanie rezerwacji...',
    resGuestsUnit: 'Osoba',
    resGuestsUnitPlural: 'Osób',
    resPlaceholderRequests: 'Preferencje żywieniowe, wybór stolika...',
    resNotice:
      'Nasz zespół sprawdzi Twoją prośbę i potwierdzi dostępność. Rezerwacje utrzymujemy przez 15 minut od wyznaczonej godziny.',
    resSuccessPre: 'Zgłoszenie Zapisane',
    resCode: 'Numer Zgłoszenia',
    resSpecialDirective: 'Specjalne Życzenia',
    resBackBtn: 'Zarezerwuj Kolejny Stolik',
    resWhatsappSendBtn: 'Kontynuuj przez WhatsApp',
    resEmailSendBtn: 'Wyślij przez E-mail',
    resChooseContactHeading: 'Wybierz sposób kontaktu',
    resWhatsappInstruction:
      'Twoje dane zostały zapisane. Wybierz WhatsApp lub E-mail poniżej, aby wysłać prośbę do naszego zespołu.',
    resWhatsappOptionalNote:
      'Wybranie WhatsApp lub E-mail otworzy gotową wiadomość, wystarczy nacisnąć Wyślij. Możesz też poczekać na kontakt zespołu.',
    resFallbackHeading: 'Dokończ swoją rezerwację',
    resFallbackDesc:
      'Zapis online jest chwilowo niedostępny, dlatego zgłoszenie nie zostało zapisane w bazie strony. Twoje dane są gotowe poniżej: wyślij prośbę bezpośrednio przez WhatsApp lub E-mail, a nasz zespół wkrótce się z Tobą skontaktuje.',
    resFallbackRetryBtn: 'Spróbuj ponownie zapisać online',
  },
};
