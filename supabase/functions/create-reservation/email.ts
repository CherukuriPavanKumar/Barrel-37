import type { SupportedLanguage } from './validation.ts';

export interface ReservationEmailDetails {
  confirmationCode: string;
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  submittedAt: string;
  language: SupportedLanguage;
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildRestaurantNotificationEmail(details: ReservationEmailDetails): {
  subject: string;
  html: string;
} {
  const safeName = escapeHtml(details.fullName);
  const safeEmail = escapeHtml(details.email);
  const safePhone = escapeHtml(details.phone);
  const safeDate = escapeHtml(details.date);
  const safeTime = escapeHtml(details.time);
  const safeCode = escapeHtml(details.confirmationCode);
  const safeSubmittedAt = escapeHtml(details.submittedAt);
  const safeRequests = details.specialRequests
    ? escapeHtml(details.specialRequests)
    : 'None';

  return {
    subject: 'New Reservation Request - Barrel 37',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #f4f0ea; border: 1px solid #262626; padding: 24px;">
        <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #c4a67b;">Barrel 37 Bar and Kitchen</p>
        <h1 style="margin: 0 0 16px; font-size: 22px; color: #f4f0ea;">New Reservation Request</h1>
        <p style="margin: 0 0 20px; font-size: 14px; color: #d4d4d4;">
          A new reservation request has been saved to the database. Please review and contact the guest if confirmation is required.
        </p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #a3a3a3; border-bottom: 1px solid #1f1f1f;">Reference</td><td style="padding: 8px 0; color: #c4a67b; font-weight: bold; border-bottom: 1px solid #1f1f1f;">${safeCode}</td></tr>
          <tr><td style="padding: 8px 0; color: #a3a3a3; border-bottom: 1px solid #1f1f1f;">Customer Name</td><td style="padding: 8px 0; color: #f4f0ea; border-bottom: 1px solid #1f1f1f;">${safeName}</td></tr>
          <tr><td style="padding: 8px 0; color: #a3a3a3; border-bottom: 1px solid #1f1f1f;">Email</td><td style="padding: 8px 0; color: #f4f0ea; border-bottom: 1px solid #1f1f1f;">${safeEmail}</td></tr>
          <tr><td style="padding: 8px 0; color: #a3a3a3; border-bottom: 1px solid #1f1f1f;">Phone</td><td style="padding: 8px 0; color: #f4f0ea; border-bottom: 1px solid #1f1f1f;">${safePhone}</td></tr>
          <tr><td style="padding: 8px 0; color: #a3a3a3; border-bottom: 1px solid #1f1f1f;">Date</td><td style="padding: 8px 0; color: #f4f0ea; border-bottom: 1px solid #1f1f1f;">${safeDate}</td></tr>
          <tr><td style="padding: 8px 0; color: #a3a3a3; border-bottom: 1px solid #1f1f1f;">Time</td><td style="padding: 8px 0; color: #f4f0ea; border-bottom: 1px solid #1f1f1f;">${safeTime}</td></tr>
          <tr><td style="padding: 8px 0; color: #a3a3a3; border-bottom: 1px solid #1f1f1f;">Guests</td><td style="padding: 8px 0; color: #f4f0ea; border-bottom: 1px solid #1f1f1f;">${details.guests}</td></tr>
          <tr><td style="padding: 8px 0; color: #a3a3a3; border-bottom: 1px solid #1f1f1f;">Special Requests</td><td style="padding: 8px 0; color: #f4f0ea; border-bottom: 1px solid #1f1f1f;">${safeRequests}</td></tr>
          <tr><td style="padding: 8px 0; color: #a3a3a3;">Submitted At</td><td style="padding: 8px 0; color: #a3a3a3;">${safeSubmittedAt}</td></tr>
        </table>
      </div>
    `,
  };
}

export function buildCustomerAcknowledgementEmail(details: ReservationEmailDetails): {
  subject: string;
  html: string;
} {
  const safeName = escapeHtml(details.fullName);
  const safeDate = escapeHtml(details.date);
  const safeTime = escapeHtml(details.time);
  const safeCode = escapeHtml(details.confirmationCode);
  const isPl = details.language === 'pl';

  return {
    subject: isPl
      ? 'Otrzymaliśmy Twoje zgłoszenie rezerwacji - Barrel 37'
      : 'We Received Your Reservation Request - Barrel 37',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #f4f0ea; border: 1px solid #262626; padding: 24px;">
        <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #c4a67b;">Barrel 37 Bar and Kitchen</p>
        <h1 style="margin: 0 0 16px; font-size: 22px; color: #f4f0ea;">
          ${isPl ? 'Otrzymaliśmy Twoje zgłoszenie rezerwacji' : 'We Received Your Reservation Request'}
        </h1>
        <p style="margin: 0 0 16px; font-size: 14px; color: #d4d4d4;">
          ${isPl ? `Cześć ${safeName}, dziękujemy za kontakt z Barrel 37 Bar and Kitchen.` : `Hello ${safeName}, thank you for contacting Barrel 37 Bar and Kitchen.`}
        </p>
        <p style="margin: 0 0 20px; font-size: 14px; color: #d4d4d4;">
          ${
            isPl
              ? 'Twoje zgłoszenie rezerwacji zostało zapisane. Nasz zespół skontaktuje się z Tobą, jeśli rezerwacja będzie wymagała dodatkowego potwierdzenia.'
              : 'Your reservation request has been received. Our team will contact you if your request requires confirmation.'
          }
        </p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
          <tr><td style="padding: 8px 0; color: #a3a3a3; border-bottom: 1px solid #1f1f1f;">${isPl ? 'Numer zgłoszenia' : 'Reservation Reference'}</td><td style="padding: 8px 0; color: #c4a67b; font-weight: bold; border-bottom: 1px solid #1f1f1f;">${safeCode}</td></tr>
          <tr><td style="padding: 8px 0; color: #a3a3a3; border-bottom: 1px solid #1f1f1f;">${isPl ? 'Data' : 'Date'}</td><td style="padding: 8px 0; color: #f4f0ea; border-bottom: 1px solid #1f1f1f;">${safeDate}</td></tr>
          <tr><td style="padding: 8px 0; color: #a3a3a3; border-bottom: 1px solid #1f1f1f;">${isPl ? 'Godzina' : 'Time'}</td><td style="padding: 8px 0; color: #f4f0ea; border-bottom: 1px solid #1f1f1f;">${safeTime}</td></tr>
          <tr><td style="padding: 8px 0; color: #a3a3a3;">${isPl ? 'Liczba gości' : 'Guests'}</td><td style="padding: 8px 0; color: #f4f0ea;">${details.guests}</td></tr>
        </table>
        <div style="border-top: 1px solid #262626; padding-top: 16px; font-size: 13px; color: #a3a3a3;">
          <p style="margin: 0 0 6px; color: #f4f0ea; font-weight: bold;">Barrel 37 Bar and Kitchen</p>
          <p style="margin: 0 0 4px;">ul. Józefa Dietla 37, 31-062 Kraków, Poland</p>
          <p style="margin: 0 0 4px;">Tel / WhatsApp: +48 500 458 966</p>
          <p style="margin: 0;">E-mail: joinusbarrel37@gmail.com</p>
        </div>
      </div>
    `,
  };
}

export async function sendResendEmail(params: {
  apiKey: string;
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
  fetchImpl?: typeof fetch;
}): Promise<boolean> {
  const fetcher = params.fetchImpl ?? fetch;
  const response = await fetcher('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      ...(params.replyTo ? { reply_to: params.replyTo } : {}),
      subject: params.subject,
      html: params.html,
    }),
  });

  return response.ok;
}
