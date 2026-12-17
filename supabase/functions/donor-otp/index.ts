import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders, jsonResponse } from '../_shared/cors.ts';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const OTP_EXPIRY_MINUTES = 10;
const COOLDOWN_SECONDS = 60;
const HOURLY_LIMIT = 6;
const MAX_VERIFY_ATTEMPTS = 5;

async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateSixDigitOtp(): string {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return String(100000 + (arr[0] % 900000));
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
    const resendKey = Deno.env.get('RESEND_API_KEY') ?? '';

    if (!supabaseUrl || !serviceKey) {
      return jsonResponse({ error: 'Supabase runtime environment missing' }, 500);
    }

    const admin = createClient(supabaseUrl, serviceKey);
    const payload = (await req.json()) as {
      action?: string;
      email?: string;
      otp_id?: string;
      code?: string;
    };

    const action = payload.action;
    const normalizedEmail = (payload.email ?? '').trim().toLowerCase();

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
    }

    if (action === 'send') {
      if (!resendKey) {
        return jsonResponse(
          { error: 'Email service key (RESEND_API_KEY) is not configured yet.' },
          500
        );
      }

      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
      const { data: recentRows, error: recentErr } = await admin
        .from('email_otps')
        .select('id, created_at')
        .eq('email', normalizedEmail)
        .gte('created_at', oneHourAgo)
        .order('created_at', { ascending: false });

      if (recentErr) {
        return jsonResponse({ error: 'Unable to check verification cooldown.' }, 500);
      }

      if (recentRows && recentRows.length > 0) {
        const latestMs = new Date(recentRows[0].created_at).getTime();
        const elapsedSec = Math.floor((Date.now() - latestMs) / 1000);
        if (elapsedSec < COOLDOWN_SECONDS) {
          return jsonResponse(
            {
              error: `Please wait ${COOLDOWN_SECONDS - elapsedSec} seconds before requesting a new code.`,
            },
            429
          );
        }
        if (recentRows.length >= HOURLY_LIMIT) {
          return jsonResponse(
            { error: 'Too many verification requests. Please try again after some time.' },
            429
          );
        }
      }

      const code = generateSixDigitOtp();
      const salt = crypto.randomUUID();
      const hash = await sha256Hex(`${salt}:${code}`);
      const expiresAt = new Date(
        Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000
      ).toISOString();

      const { data: inserted, error: insertErr } = await admin
        .from('email_otps')
        .insert({
          email: normalizedEmail,
          otp_hash: `${salt}:${hash}`,
          expires_at: expiresAt,
        })
        .select('id')
        .single();

      if (insertErr || !inserted) {
        return jsonResponse({ error: 'Failed to create OTP challenge.' }, 500);
      }

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'JAGATI Foundation <verify@jagatifoundation.org>',
          reply_to: 'contact@jagatifoundation.org',
          to: [normalizedEmail],
          subject: `Your JAGATI Foundation verification code: ${code}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto; border: 1px solid #e2e8f0; background: #ffffff; padding: 28px;">
              <div style="border-bottom: 3px solid #0e4d35; padding-bottom: 14px; margin-bottom: 20px;">
                <p style="margin: 0; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #e06419; font-weight: 700;">JAGATI FOUNDATION // EMAIL VERIFICATION</p>
                <h1 style="margin: 6px 0 0; font-size: 20px; color: #0f1714;">Verify Your Email Address</h1>
              </div>
              <p style="font-size: 14px; line-height: 1.6; color: #334155;">
                Enter this 6-digit verification code on the JAGATI Foundation Donate page so we can deliver your official contribution receipt once your payment is verified:
              </p>
              <div style="margin: 22px 0; background: #f7f8fa; border: 1px solid #cbd5e1; border-left: 4px solid #0b4f7a; padding: 16px 20px; text-align: center;">
                <span style="font-family: ui-monospace, SFMono-Regular, monospace; font-size: 30px; font-weight: 700; letter-spacing: 0.28em; color: #0f1714;">${code}</span>
              </div>
              <p style="font-size: 12px; line-height: 1.6; color: #64748b;">
                This code expires in ${OTP_EXPIRY_MINUTES} minutes. If you did not request this, you can safely ignore this email.
              </p>
              <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
              <p style="margin: 0; font-size: 11px; color: #64748b;">
                Joint Action For Growth And Transformative Initiatives (JAGATI) Foundation &middot; Bhubaneswar, Odisha
              </p>
            </div>
          `,
          text: `Your JAGATI Foundation email verification code is: ${code}. It expires in ${OTP_EXPIRY_MINUTES} minutes.`,
        }),
      });

      if (!resendRes.ok) {
        const errBody = await resendRes.text();
        return jsonResponse(
          { error: `Failed to send verification email (${resendRes.status}): ${errBody}` },
          502
        );
      }

      return jsonResponse({
        ok: true,
        otp_id: inserted.id,
        expires_in_seconds: OTP_EXPIRY_MINUTES * 60,
      });
    }

    if (action === 'verify') {
      const otpId = (payload.otp_id ?? '').trim();
      const code = (payload.code ?? '').trim();

      if (!otpId || !/^\d{6}$/.test(code)) {
        return jsonResponse({ error: 'Please enter the 6-digit verification code.' }, 400);
      }

      const { data: row, error: fetchErr } = await admin
        .from('email_otps')
        .select('*')
        .eq('id', otpId)
        .eq('email', normalizedEmail)
        .single();

      if (fetchErr || !row) {
        return jsonResponse({ error: 'Verification session not found. Please request a new code.' }, 404);
      }

      if (row.used) {
        return jsonResponse({ error: 'This code was already used. Please request a new code.' }, 400);
      }

      if (new Date(row.expires_at).getTime() < Date.now()) {
        return jsonResponse({ error: 'Verification code expired. Please request a new code.' }, 400);
      }

      if ((row.attempts ?? 0) >= MAX_VERIFY_ATTEMPTS) {
        return jsonResponse({ error: 'Too many invalid attempts. Please request a new code.' }, 429);
      }

      const [salt, storedHash] = String(row.otp_hash).split(':');
      const incomingHash = await sha256Hex(`${salt}:${code}`);

      if (incomingHash !== storedHash) {
        await admin
          .from('email_otps')
          .update({ attempts: (row.attempts ?? 0) + 1 })
          .eq('id', otpId);
        return jsonResponse({ error: 'Incorrect verification code. Please check and retry.' }, 400);
      }

      const verificationToken = crypto.randomUUID();
      const { error: updateErr } = await admin
        .from('email_otps')
        .update({
          verified: true,
          verification_token: verificationToken,
        })
        .eq('id', otpId);

      if (updateErr) {
        return jsonResponse({ error: 'Could not finalize email verification.' }, 500);
      }

      return jsonResponse({
        ok: true,
        otp_id: otpId,
        verification_token: verificationToken,
      });
    }

    return jsonResponse({ error: 'Unsupported action.' }, 400);
  } catch (err) {
    return jsonResponse(
      { error: err instanceof Error ? err.message : 'Unexpected server error' },
      500
    );
  }
});
