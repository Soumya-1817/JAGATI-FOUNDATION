import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders, jsonResponse } from '../_shared/cors.ts';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const UTR_REGEX = /^[A-Za-z0-9\-/]{6,64}$/;
const OTP_SUBMIT_GRACE_MS = 45 * 60 * 1000;

interface SubmitDonationBody {
  mode?: 'receipt' | 'direct' | 'anonymous';
  donor_name?: string;
  donor_email?: string;
  donor_address?: string;
  donor_phone?: string;
  needs_80g?: boolean;
  donor_pan?: string;
  amount?: number;
  impact_area?: string;
  utr_number?: string;
  payment_date?: string;
  otp_id?: string;
  verification_token?: string;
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
    if (!supabaseUrl || !serviceKey) {
      return jsonResponse({ error: 'Supabase runtime environment missing' }, 500);
    }

    const admin = createClient(supabaseUrl, serviceKey);
    const body = (await req.json()) as SubmitDonationBody;

    const mode = body.mode;
    if (mode !== 'receipt' && mode !== 'direct' && mode !== 'anonymous') {
      return jsonResponse({ error: 'Invalid contribution mode.' }, 400);
    }

    const amount = Math.round(Number(body.amount ?? 0));
    if (!Number.isFinite(amount) || amount < 1 || amount > 100000000) {
      return jsonResponse({ error: 'Please enter a valid contribution amount.' }, 400);
    }

    const impactArea = (body.impact_area ?? '').trim();
    if (impactArea.length < 2) {
      return jsonResponse({ error: 'Please select an impact area.' }, 400);
    }

    const utrNumber = (body.utr_number ?? '').trim().toUpperCase();
    if (!UTR_REGEX.test(utrNumber)) {
      return jsonResponse(
        { error: 'Please enter a valid UTR / Transaction Reference ID (6-64 characters).' },
        400
      );
    }

    const paymentDate = (body.payment_date ?? '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(paymentDate)) {
      return jsonResponse({ error: 'Please choose a valid payment date.' }, 400);
    }
    const parsedDate = new Date(`${paymentDate}T00:00:00Z`);
    if (Number.isNaN(parsedDate.getTime()) || parsedDate.getTime() > Date.now() + 86400000) {
      return jsonResponse({ error: 'Payment date cannot be in the future.' }, 400);
    }

    // Check duplicate active UTR submission in last 30 days
    const { data: existingUtr } = await admin
      .from('donations')
      .select('id, status')
      .eq('utr_number', utrNumber)
      .in('status', ['pending', 'verified'])
      .limit(1);

    if (existingUtr && existingUtr.length > 0) {
      return jsonResponse(
        { error: 'This UTR / Transaction Reference number has already been submitted.' },
        409
      );
    }

    let insertPayload: Record<string, unknown>;

    if (mode === 'anonymous') {
      if (amount > 2000) {
        return jsonResponse(
          {
            error:
              'Anonymous gifts are capped at INR 2,000. Above INR 2,000 please choose Direct Contribution or Official Receipt.',
          },
          400
        );
      }

      insertPayload = {
        is_anonymous: true,
        donor_name: null,
        donor_email: null,
        email_verified: false,
        donor_address: null,
        donor_phone: null,
        amount,
        impact_area: impactArea,
        needs_receipt: false,
        donor_pan: null,
        utr_number: utrNumber,
        payment_date: paymentDate,
        status: 'pending',
      };
    } else if (mode === 'direct') {
      const donorName = (body.donor_name ?? '').trim();
      const donorAddress = (body.donor_address ?? '').trim();
      if (donorName.length < 2) {
        return jsonResponse({ error: 'Please enter your full name.' }, 400);
      }
      if (donorAddress.length < 4) {
        return jsonResponse({ error: 'Please enter your city / residential address.' }, 400);
      }

      insertPayload = {
        is_anonymous: false,
        donor_name: donorName,
        donor_email: null,
        email_verified: false,
        donor_address: donorAddress,
        donor_phone: null,
        amount,
        impact_area: impactArea,
        needs_receipt: false,
        donor_pan: null,
        utr_number: utrNumber,
        payment_date: paymentDate,
        status: 'pending',
      };
    } else {
      const donorName = (body.donor_name ?? '').trim();
      const donorAddress = (body.donor_address ?? '').trim();
      const donorEmail = (body.donor_email ?? '').trim().toLowerCase();
      const donorPhone = (body.donor_phone ?? '').trim() || null;
      const needs80g = body.needs_80g !== false;
      const donorPan = (body.donor_pan ?? '').trim().toUpperCase() || null;

      if (donorName.length < 2) {
        return jsonResponse({ error: 'Please enter your full name.' }, 400);
      }
      if (donorAddress.length < 6) {
        return jsonResponse({ error: 'Please enter your complete residential / billing address.' }, 400);
      }
      if (!EMAIL_REGEX.test(donorEmail)) {
        return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
      }

      if (needs80g) {
        if (!donorPan || !PAN_REGEX.test(donorPan)) {
          return jsonResponse(
            { error: 'Please enter a valid 10-character PAN number (e.g. ABCDE1234F) for 80G certificate.' },
            400
          );
        }
      }

      const otpId = (body.otp_id ?? '').trim();
      const verificationToken = (body.verification_token ?? '').trim();
      if (!otpId || !verificationToken) {
        return jsonResponse(
          { error: 'Please verify your email address with the 6-digit OTP first.' },
          400
        );
      }

      const { data: otpRow, error: otpErr } = await admin
        .from('email_otps')
        .select('*')
        .eq('id', otpId)
        .eq('email', donorEmail)
        .single();

      if (otpErr || !otpRow || !otpRow.verified || otpRow.verification_token !== verificationToken) {
        return jsonResponse(
          { error: 'Email verification is invalid or expired. Please verify your email again.' },
          403
        );
      }

      if (otpRow.used) {
        return jsonResponse(
          { error: 'This email verification has already been used. Please verify again.' },
          403
        );
      }

      const ageMs = Date.now() - new Date(otpRow.created_at).getTime();
      if (ageMs > OTP_SUBMIT_GRACE_MS) {
        return jsonResponse(
          { error: 'Email verification session timed out. Please re-verify your email.' },
          403
        );
      }

      insertPayload = {
        is_anonymous: false,
        donor_name: donorName,
        donor_email: donorEmail,
        email_verified: true,
        donor_address: donorAddress,
        donor_phone: donorPhone,
        amount,
        impact_area: impactArea,
        needs_receipt: true,
        donor_pan: needs80g ? donorPan : null,
        utr_number: utrNumber,
        payment_date: paymentDate,
        status: 'pending',
      };

      const { error: markUsedErr } = await admin
        .from('email_otps')
        .update({ used: true })
        .eq('id', otpId);

      if (markUsedErr) {
        return jsonResponse({ error: 'Unable to consume email verification.' }, 500);
      }
    }

    const { data: created, error: createErr } = await admin
      .from('donations')
      .insert(insertPayload)
      .select('id, status, created_at')
      .single();

    if (createErr || !created) {
      return jsonResponse({ error: createErr?.message ?? 'Failed to record donation.' }, 500);
    }

    return jsonResponse({
      ok: true,
      id: created.id,
      status: created.status,
    });
  } catch (err) {
    return jsonResponse(
      { error: err instanceof Error ? err.message : 'Unexpected server error' },
      500
    );
  }
});
