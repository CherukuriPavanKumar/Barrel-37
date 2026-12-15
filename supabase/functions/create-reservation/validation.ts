export const ALLOWED_TIME_SLOTS = [
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
] as const;

export type SupportedLanguage = 'en' | 'pl';

export interface ValidatedReservationInput {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  language: SupportedLanguage;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s().-]{5,30}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function getTodayInWarsaw(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Warsaw',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().split('T')[0];
  }
}

export function isValidCalendarDate(dateStr: string): boolean {
  if (!DATE_REGEX.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function validateReservationPayload(
  raw: unknown,
  todayStr: string = getTodayInWarsaw()
): { ok: true; data: ValidatedReservationInput } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Invalid request body.' };
  }

  const body = raw as Record<string, unknown>;
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const date = typeof body.date === 'string' ? body.date.trim() : '';
  const time = typeof body.time === 'string' ? body.time.trim() : '';
  const guestsRaw = typeof body.guests === 'number' ? body.guests : Number(body.guests);
  const specialRequestsRaw =
    typeof body.specialRequests === 'string' ? body.specialRequests.trim() : '';
  const language: SupportedLanguage = body.language === 'en' ? 'en' : 'pl';

  if (fullName.length < 2 || fullName.length > 120) {
    return { ok: false, error: 'Full name must be between 2 and 120 characters.' };
  }

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return { ok: false, error: 'A valid email address is required.' };
  }

  if (!phone || !PHONE_REGEX.test(phone) || phone.replace(/\D/g, '').length < 5) {
    return { ok: false, error: 'A valid phone number is required.' };
  }

  if (!isValidCalendarDate(date)) {
    return { ok: false, error: 'A valid reservation date (YYYY-MM-DD) is required.' };
  }

  if (date < todayStr) {
    return { ok: false, error: 'Reservation date cannot be in the past.' };
  }

  if (!(ALLOWED_TIME_SLOTS as readonly string[]).includes(time)) {
    return { ok: false, error: 'Selected time slot is not available.' };
  }

  if (!Number.isInteger(guestsRaw) || guestsRaw < 1 || guestsRaw > 12) {
    return { ok: false, error: 'Guest count must be an integer between 1 and 12.' };
  }

  if (specialRequestsRaw.length > 1000) {
    return { ok: false, error: 'Special requests must not exceed 1000 characters.' };
  }

  return {
    ok: true,
    data: {
      fullName,
      email,
      phone,
      date,
      time,
      guests: guestsRaw,
      specialRequests: specialRequestsRaw || undefined,
      language,
    },
  };
}

export function generateConfirmationCode(): string {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  const num = 100000 + (arr[0] % 900000);
  return `BRL-${num}`;
}
