import {
  buildCustomerAcknowledgementEmail,
  buildRestaurantNotificationEmail,
  sendResendEmail,
} from './email.ts';
import {
  generateConfirmationCode,
  validateReservationPayload,
} from './validation.ts';

const ALLOWED_ORIGINS = new Set([
  'https://www.barrel37.com',
  'https://barrel37.com',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]);

export interface ReservationRecord {
  id?: string;
  confirmationCode: string;
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  created_at?: string;
}

export interface CreateReservationDeps {
  getEnv: (key: string) => string | undefined;
  insertReservation: (
    row: Omit<ReservationRecord, 'id' | 'created_at'>
  ) => Promise<{ data: ReservationRecord | null; error: { code?: string; message?: string } | null }>;
  sendEmail?: typeof sendResendEmail;
  todayStr?: string;
}

function buildCorsHeaders(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };

  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }

  return headers;
}

function jsonResponse(
  status: number,
  body: unknown,
  corsHeaders: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json',
    },
  });
}

export async function handleCreateReservation(
  req: Request,
  deps: CreateReservationDeps
): Promise<Response> {
  const origin = req.headers.get('origin');
  const corsHeaders = buildCorsHeaders(origin);

  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return jsonResponse(403, { error: 'Origin not allowed.' }, corsHeaders);
  }

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse(405, { error: 'Method not allowed.' }, corsHeaders);
  }

  const MAX_BODY_BYTES = 16384;
  const contentLengthHeader = req.headers.get('content-length');
  if (contentLengthHeader && Number(contentLengthHeader) > MAX_BODY_BYTES) {
    return jsonResponse(413, { error: 'Request payload is too large.' }, corsHeaders);
  }

  let rawBodyText = '';
  let parsedBody: unknown;
  try {
    rawBodyText = await req.text();
    if (new TextEncoder().encode(rawBodyText).length > MAX_BODY_BYTES) {
      return jsonResponse(413, { error: 'Request payload is too large.' }, corsHeaders);
    }
    parsedBody = JSON.parse(rawBodyText);
  } catch {
    return jsonResponse(400, { error: 'Invalid JSON payload.' }, corsHeaders);
  }

  const validation = validateReservationPayload(parsedBody, deps.todayStr);
  if (validation.ok === false) {
    return jsonResponse(400, { error: validation.error }, corsHeaders);
  }

  const input = validation.data;
  let savedRecord: ReservationRecord | null = null;
  let lastDbErrorCode: string | undefined;

  for (let attempt = 0; attempt < 3; attempt++) {
    const confirmationCode = generateConfirmationCode();
    const { data, error } = await deps.insertReservation({
      confirmationCode,
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      date: input.date,
      time: input.time,
      guests: input.guests,
      specialRequests: input.specialRequests,
    });

    if (!error && data) {
      savedRecord = data;
      break;
    }

    lastDbErrorCode = error?.code;
    if (error?.code !== '23505') {
      break;
    }
  }

  if (!savedRecord) {
    console.error('Reservation database insert failed', { code: lastDbErrorCode || 'unknown' });
    return jsonResponse(
      500,
      { error: 'Unable to save reservation request right now. Please contact the restaurant directly.' },
      corsHeaders
    );
  }

  const resendApiKey = deps.getEnv('RESEND_API_KEY')?.trim();
  const fromEmail = deps.getEnv('RESERVATION_FROM_EMAIL')?.trim();
  const restaurantEmail =
    deps.getEnv('RESTAURANT_NOTIFICATION_EMAIL')?.trim() || 'joinusbarrel37@gmail.com';
  const emailConfigured = Boolean(resendApiKey && fromEmail);

  let restaurantEmailSent = false;
  let customerEmailSent = false;

  if (emailConfigured && resendApiKey && fromEmail) {
    const emailSender = deps.sendEmail ?? sendResendEmail;
    const emailDetails = {
      confirmationCode: savedRecord.confirmationCode,
      fullName: savedRecord.fullName,
      email: savedRecord.email,
      phone: savedRecord.phone,
      date: savedRecord.date,
      time: savedRecord.time,
      guests: savedRecord.guests,
      specialRequests: savedRecord.specialRequests,
      submittedAt: savedRecord.created_at || new Date().toISOString(),
      language: input.language,
    };

    try {
      const restaurantMsg = buildRestaurantNotificationEmail(emailDetails);
      restaurantEmailSent = await emailSender({
        apiKey: resendApiKey,
        from: fromEmail,
        to: restaurantEmail,
        replyTo: savedRecord.email,
        subject: restaurantMsg.subject,
        html: restaurantMsg.html,
      });
    } catch {
      console.error('Restaurant notification email failed');
    }

    try {
      const customerMsg = buildCustomerAcknowledgementEmail(emailDetails);
      customerEmailSent = await emailSender({
        apiKey: resendApiKey,
        from: fromEmail,
        to: savedRecord.email,
        replyTo: restaurantEmail,
        subject: customerMsg.subject,
        html: customerMsg.html,
      });
    } catch {
      console.error('Customer acknowledgement email failed');
    }
  }

  return jsonResponse(
    201,
    {
      reservation: savedRecord,
      notifications: {
        emailConfigured,
        restaurantEmailSent,
        customerEmailSent,
      },
    },
    corsHeaders
  );
}
