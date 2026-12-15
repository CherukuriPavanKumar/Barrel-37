import type { Language, Reservation } from '../types';

export const CONTACT_CONFIG = {
  businessName: 'Barrel 37 Bar and Kitchen',
  shortBrand: 'BARREL 37',
  address: {
    street: 'ul. Józefa Dietla 37',
    postalCode: '31-062',
    city: 'Kraków',
    district: 'Kazimierz',
    country: 'Poland',
    full: 'ul. Józefa Dietla 37, 31-062 Kraków, Poland',
  },
  email: 'joinusbarrel37@gmail.com',
  emailHref: 'mailto:joinusbarrel37@gmail.com',
  phoneDisplay: '+48 500 458 966',
  phoneHref: 'tel:+48500458966',
  whatsappUrl: 'https://wa.me/48500458966',
  websiteUrl: 'https://www.barrel37.com',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=J%C3%B3zefa+Dietla+37%2C+31-062+Krak%C3%B3w%2C+Poland',
  mapsEmbedUrl:
    'https://maps.google.com/maps?width=100%25&height=600&hl=en&q=J%C3%B3zefa%20Dietla%2037,%2031-062%20Krak%C3%B3w,%20Poland+(Barrel%2037)&t=&z=15&ie=UTF8&iwloc=B&output=embed',
  facebookUrl: 'https://www.facebook.com/share/1CpHSQygqZ/?mibextid=wwXIfr',
  instagramUrl: 'https://www.instagram.com/barrel37_krakow?fqnt=MWk3YXppbm1yNDd3dQ==',
  googleReviewsUrl: 'https://maps.app.goo.gl/WsWxhfJxtsbtuUCX7?g_st=ic',
} as const;

export type WhatsAppReservationInput = Omit<Reservation, 'confirmationCode'> & {
  confirmationCode?: string;
};

export function buildReservationWhatsAppMessage(
  reservation: WhatsAppReservationInput,
  language: Language = 'pl'
): string {
  const isPl = language === 'pl';
  const ref = reservation.confirmationCode?.trim();
  const specialRequests = reservation.specialRequests?.trim();

  const lines = isPl
    ? [
        'Dzień dobry, zespole Barrel 37!',
        '',
        'Chciałbym/Chciałabym wysłać prośbę o rezerwację.',
        '',
        '*Szczegóły rezerwacji:*',
        `- Imię i nazwisko: ${reservation.fullName.trim()}`,
        `- E-mail: ${reservation.email.trim()}`,
        `- Telefon: ${reservation.phone.trim()}`,
        `- Data: ${reservation.date}`,
        `- Godzina: ${reservation.time}`,
        `- Liczba gości: ${reservation.guests}`,
      ]
    : [
        'Hello Barrel 37 team!',
        '',
        'I would like to request a reservation.',
        '',
        '*Reservation details:*',
        `- Guest name: ${reservation.fullName.trim()}`,
        `- Email: ${reservation.email.trim()}`,
        `- Phone: ${reservation.phone.trim()}`,
        `- Date: ${reservation.date}`,
        `- Time: ${reservation.time}`,
        `- Number of guests: ${reservation.guests}`,
      ];

  if (specialRequests) {
    lines.push(`- ${isPl ? 'Specjalne życzenia' : 'Special requests'}: ${specialRequests}`);
  }

  if (ref) {
    lines.push('');
    lines.push(
      isPl ? `*Numer zgłoszenia:* ${ref}` : `*Reservation reference:* ${ref}`
    );
  }

  lines.push('');
  lines.push(
    isPl
      ? 'Proszę o informację, czy rezerwacja może zostać potwierdzona.'
      : 'Please let me know if this reservation can be accommodated.'
  );
  lines.push('');
  lines.push(isPl ? 'Dziękuję!' : 'Thank you!');

  return lines.join('\n');
}

export function buildReservationWhatsAppUrl(
  reservation: WhatsAppReservationInput,
  language: Language = 'pl'
): string {
  const message = buildReservationWhatsAppMessage(reservation, language);
  return `${CONTACT_CONFIG.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildReservationEmailSubject(language: Language = 'pl'): string {
  return language === 'pl'
    ? 'Prośba o rezerwację - Barrel 37'
    : 'Reservation Request - Barrel 37';
}

export function buildReservationEmailBody(
  reservation: WhatsAppReservationInput,
  language: Language = 'pl'
): string {
  const isPl = language === 'pl';
  const ref = reservation.confirmationCode?.trim();
  const specialRequests = reservation.specialRequests?.trim();

  const lines = isPl
    ? [
        'Dzień dobry, zespole Barrel 37!',
        '',
        'Chciałbym/Chciałabym wysłać prośbę o rezerwację.',
        '',
        'SZCZEGÓŁY REZERWACJI:',
        '',
        `Imię i nazwisko: ${reservation.fullName.trim()}`,
        `E-mail: ${reservation.email.trim()}`,
        `Telefon: ${reservation.phone.trim()}`,
        `Data: ${reservation.date}`,
        `Godzina: ${reservation.time}`,
        `Liczba gości: ${reservation.guests}`,
      ]
    : [
        'Hello Barrel 37 team!',
        '',
        'I would like to request a reservation.',
        '',
        'RESERVATION DETAILS:',
        '',
        `Guest name: ${reservation.fullName.trim()}`,
        `Email: ${reservation.email.trim()}`,
        `Phone: ${reservation.phone.trim()}`,
        `Date: ${reservation.date}`,
        `Time: ${reservation.time}`,
        `Number of guests: ${reservation.guests}`,
      ];

  if (specialRequests) {
    lines.push(`${isPl ? 'Specjalne życzenia' : 'Special requests'}: ${specialRequests}`);
  }

  if (ref) {
    lines.push('');
    lines.push(`${isPl ? 'Numer zgłoszenia' : 'Reservation reference'}: ${ref}`);
  }

  lines.push('');
  lines.push(
    isPl
      ? 'Proszę o informację, czy rezerwacja może zostać potwierdzona.'
      : 'Please let me know if this reservation can be accommodated.'
  );
  lines.push('');
  lines.push(isPl ? 'Dziękuję!' : 'Thank you!');

  return lines.join('\n');
}

export function buildReservationEmailUrl(
  reservation: WhatsAppReservationInput,
  language: Language = 'pl'
): string {
  const subject = buildReservationEmailSubject(language);
  const body = buildReservationEmailBody(reservation, language);
  return `${CONTACT_CONFIG.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
