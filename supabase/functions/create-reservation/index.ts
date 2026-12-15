import { createClient } from 'npm:@supabase/supabase-js@2';
import { handleCreateReservation } from './handler.ts';

Deno.serve(async (req) => {
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!supabaseUrl || !serviceRoleKey) {
    return new Response(
      JSON.stringify({ error: 'Server database configuration is missing.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return handleCreateReservation(req, {
    getEnv: (key) => Deno.env.get(key),
    insertReservation: async (row) => {
      const { data, error } = await supabaseAdmin
        .from('reservations')
        .insert([row])
        .select('id, confirmationCode, fullName, email, phone, date, time, guests, specialRequests, created_at')
        .single();

      return {
        data,
        error: error ? { code: error.code, message: error.message } : null,
      };
    },
  });
});
