import { createClient } from 'npm:@supabase/supabase-js@2';
import { PDFDocument, StandardFonts, rgb } from 'npm:pdf-lib@1.17.1';
import { corsHeaders, jsonResponse } from '../_shared/cors.ts';

interface DonationRecord {
  id: string;
  is_anonymous: boolean;
  donor_name: string | null;
  donor_email: string | null;
  donor_address: string | null;
  donor_phone: string | null;
  amount: number;
  impact_area: string;
  needs_receipt: boolean;
  donor_pan: string | null;
  utr_number: string;
  payment_date: string;
  status: string;
  receipt_number: string | null;
}

function uint8ToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxChars) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

async function generateA4ReceiptPdf(
  donation: DonationRecord,
  receiptNumber: string
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4 portrait
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const emerald = rgb(14 / 255, 77 / 255, 53 / 255);
  const ocean = rgb(11 / 255, 79 / 255, 122 / 255);
  const saffron = rgb(224 / 255, 100 / 255, 25 / 255);
  const dark = rgb(15 / 255, 23 / 255, 20 / 255);
  const muted = rgb(82 / 255, 92 / 255, 88 / 255);
  const rule = rgb(215 / 255, 222 / 255, 226 / 255);
  const lightBox = rgb(247 / 255, 248 / 255, 250 / 255);

  const { width, height } = page.getSize();

  // Outer architectural frame
  page.drawRectangle({
    x: 34,
    y: 34,
    width: width - 68,
    height: height - 68,
    borderColor: rule,
    borderWidth: 1.2,
  });

  // Top tricolor accent strip (Saffron / Emerald / Ocean)
  page.drawRectangle({ x: 34, y: height - 42, width: (width - 68) / 3, height: 8, color: saffron });
  page.drawRectangle({ x: 34 + (width - 68) / 3, y: height - 42, width: (width - 68) / 3, height: 8, color: emerald });
  page.drawRectangle({ x: 34 + (2 * (width - 68)) / 3, y: height - 42, width: (width - 68) / 3, height: 8, color: ocean });

  // Header
  let y = height - 86;
  page.drawText('JAGATI FOUNDATION', {
    x: 56,
    y,
    size: 22,
    font: fontBold,
    color: emerald,
  });

  y -= 18;
  page.drawText('Joint Action For Growth And Transformative Initiatives (Public Charitable Trust)', {
    x: 56,
    y,
    size: 9.5,
    font: fontRegular,
    color: muted,
  });

  y -= 14;
  page.drawText('G/L-36, First Floor, V.S.S. Nagar, Bhubaneswar - 751007, Odisha | contact@jagatifoundation.org', {
    x: 56,
    y,
    size: 8.5,
    font: fontRegular,
    color: muted,
  });

  y -= 22;
  page.drawLine({
    start: { x: 56, y },
    end: { x: width - 56, y },
    thickness: 1,
    color: rule,
  });

  // Receipt Title Banner
  y -= 34;
  page.drawText('CONTRIBUTION APPRECIATION RECEIPT', {
    x: 56,
    y,
    size: 14,
    font: fontBold,
    color: dark,
  });

  const issuedDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  page.drawText(`Receipt No: ${receiptNumber}`, {
    x: width - 220,
    y: y + 4,
    size: 10,
    font: fontBold,
    color: ocean,
  });
  page.drawText(`Issued On: ${issuedDate}`, {
    x: width - 220,
    y: y - 11,
    size: 9,
    font: fontRegular,
    color: muted,
  });

  // Donor Acknowledgement Paragraph
  y -= 40;
  const donorDisplayName = donation.donor_name || 'Valued Supporter';
  const ackText = `With sincere gratitude, JAGATI Foundation acknowledges the generous contribution received from ${donorDisplayName} in support of our grassroots community development mission.`;
  for (const line of wrapLines(ackText, 78)) {
    page.drawText(line, { x: 56, y, size: 11, font: fontRegular, color: dark });
    y -= 17;
  }

  // Details Box
  y -= 16;
  const boxTop = y;
  const rows: Array<[string, string]> = [
    ['Donor Name', donorDisplayName],
    ['Address', donation.donor_address || 'Not provided'],
    ['Email Address', donation.donor_email || 'Not provided'],
  ];
  if (donation.donor_phone) {
    rows.push(['Contact Number', donation.donor_phone]);
  }
  if (donation.donor_pan) {
    rows.push(['Donor PAN (80G Ref)', donation.donor_pan]);
  }
  rows.push(
    ['Contribution Amount', `INR ${Number(donation.amount).toLocaleString('en-IN')}.00`],
    ['Designated Impact Area', donation.impact_area],
    ['Transaction / UTR ID', donation.utr_number],
    ['Payment Date', donation.payment_date],
    ['Verification Status', 'Confirmed by JAGATI Foundation']
  );

  const rowHeight = 28;
  const boxHeight = rows.length * rowHeight + 16;
  page.drawRectangle({
    x: 56,
    y: boxTop - boxHeight,
    width: width - 112,
    height: boxHeight,
    color: lightBox,
    borderColor: rule,
    borderWidth: 1,
  });

  let rowY = boxTop - 22;
  for (const [label, value] of rows) {
    page.drawText(label.toUpperCase(), {
      x: 72,
      y: rowY,
      size: 8.5,
      font: fontBold,
      color: muted,
    });
    const valueLines = wrapLines(value, 54);
    page.drawText(valueLines[0] ?? '', {
      x: 235,
      y: rowY,
      size: 10.5,
      font: label === 'Contribution Amount' || label === 'Transaction / UTR ID' ? fontBold : fontRegular,
      color: label === 'Contribution Amount' ? emerald : dark,
    });
    rowY -= rowHeight;
  }

  // Gratitude Note
  y = boxTop - boxHeight - 36;
  page.drawRectangle({
    x: 56,
    y: y - 54,
    width: width - 112,
    height: 68,
    borderColor: saffron,
    borderWidth: 0.8,
  });

  const thanksMsg =
    'Your generosity directly strengthens rural livelihoods, climate resilience, nutrition, women empowerment, and inclusive grassroots institutions across India. Thank you for standing with JAGATI Foundation.';
  let ty = y - 6;
  for (const line of wrapLines(thanksMsg, 76)) {
    page.drawText(line, { x: 70, y: ty, size: 9.8, font: fontRegular, color: dark });
    ty -= 15;
  }

  // Footer signatory
  page.drawLine({
    start: { x: 56, y: 112 },
    end: { x: width - 56, y: 112 },
    thickness: 0.8,
    color: rule,
  });

  page.drawText('Authorized Signatory // JAGATI Foundation', {
    x: width - 255,
    y: 92,
    size: 9.5,
    font: fontBold,
    color: dark,
  });
  page.drawText('System-verified digital receipt | www.jagatifoundation.org', {
    x: 56,
    y: 66,
    size: 8.5,
    font: fontRegular,
    color: muted,
  });

  return await pdfDoc.save();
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
      return jsonResponse({ error: 'Supabase environment not configured' }, 500);
    }

    const authHeader = req.headers.get('Authorization') ?? '';
    const jwt = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (!jwt) {
      return jsonResponse({ error: 'Admin authentication required.' }, 401);
    }

    const admin = createClient(supabaseUrl, serviceKey);
    const { data: userData, error: userErr } = await admin.auth.getUser(jwt);
    if (userErr || !userData?.user) {
      return jsonResponse({ error: 'Invalid or expired admin session.' }, 401);
    }

    const body = (await req.json()) as {
      donation_id?: string;
      action?: 'verify_and_send' | 'verify_only' | 'reject';
      utr_number?: string;
      admin_notes?: string;
    };

    const donationId = (body.donation_id ?? '').trim();
    const action = body.action;
    if (!donationId || !action) {
      return jsonResponse({ error: 'Missing donation_id or action.' }, 400);
    }

    const { data: existing, error: fetchErr } = await admin
      .from('donations')
      .select('*')
      .eq('id', donationId)
      .single();

    if (fetchErr || !existing) {
      return jsonResponse({ error: 'Donation record not found.' }, 404);
    }

    const donation = existing as DonationRecord;
    const updatedUtr = (body.utr_number ?? donation.utr_number).trim().toUpperCase();
    const adminNotes = body.admin_notes?.trim() || null;

    if (action === 'reject') {
      const { error: rejErr } = await admin
        .from('donations')
        .update({
          status: 'rejected',
          utr_number: updatedUtr,
          admin_notes: adminNotes,
        })
        .eq('id', donationId);

      if (rejErr) {
        return jsonResponse({ error: 'Failed to update status.' }, 500);
      }
      return jsonResponse({ ok: true, status: 'rejected' });
    }

    const nowIso = new Date().toISOString();

    if (action === 'verify_only' || !donation.needs_receipt || !donation.donor_email) {
      const { error: verErr } = await admin
        .from('donations')
        .update({
          status: 'verified',
          verified_at: nowIso,
          utr_number: updatedUtr,
          admin_notes: adminNotes,
        })
        .eq('id', donationId);

      if (verErr) {
        return jsonResponse({ error: 'Failed to mark payment verified.' }, 500);
      }
      return jsonResponse({ ok: true, status: 'verified', emailed: false });
    }

    // Generate or reuse receipt number
    const year = new Date().getFullYear();
    const receiptNumber =
      donation.receipt_number ||
      `JGT-${year}-${donationId.replace(/-/g, '').slice(0, 6).toUpperCase()}`;

    const updatedDonation: DonationRecord = {
      ...donation,
      utr_number: updatedUtr,
      receipt_number: receiptNumber,
    };

    if (!resendKey) {
      return jsonResponse(
        { error: 'RESEND_API_KEY secret is not configured in Supabase.' },
        500
      );
    }

    const pdfBytes = await generateA4ReceiptPdf(updatedDonation, receiptNumber);
    const pdfBase64 = uint8ToBase64(pdfBytes);

    const donorDisplay = updatedDonation.donor_name || 'Valued Supporter';
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'JAGATI Foundation Receipts <receipts@jagatifoundation.org>',
        reply_to: 'contact@jagatifoundation.org',
        to: [updatedDonation.donor_email],
        subject: `Thank You & Official Receipt (${receiptNumber}) — JAGATI Foundation`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e2e8f0; background: #ffffff; padding: 28px;">
            <div style="border-bottom: 3px solid #0e4d35; padding-bottom: 14px; margin-bottom: 20px;">
              <p style="margin: 0; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #e06419; font-weight: 700;">JAGATI FOUNDATION // RECEIPT ${receiptNumber}</p>
              <h1 style="margin: 6px 0 0; font-size: 20px; color: #0f1714;">Thank You for Your Generous Contribution</h1>
            </div>
            <p style="font-size: 14px; line-height: 1.6; color: #334155;">
              Dear ${donorDisplay},
            </p>
            <p style="font-size: 14px; line-height: 1.6; color: #334155;">
              We confirm with sincere gratitude that your contribution of <strong>INR ${Number(
                updatedDonation.amount
              ).toLocaleString('en-IN')}</strong> (Ref / UTR: <strong>${updatedUtr}</strong>) towards <strong>${
          updatedDonation.impact_area
        }</strong> has been verified.
            </p>
            <p style="font-size: 14px; line-height: 1.6; color: #334155;">
              Please find your official A4 contribution receipt attached to this email as a PDF document.
            </p>
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 22px 0;" />
            <p style="margin: 0; font-size: 12px; color: #64748b; line-height: 1.5;">
              With warm regards,<br/>
              <strong>JAGATI Foundation</strong><br/>
              G/L-36, First Floor, V.S.S. Nagar, Bhubaneswar - 751007, Odisha<br/>
              contact@jagatifoundation.org &middot; www.jagatifoundation.org
            </p>
          </div>
        `,
        text: `Dear ${donorDisplay}, thank you for your verified contribution of INR ${updatedDonation.amount} (UTR: ${updatedUtr}) towards ${updatedDonation.impact_area}. Your official A4 PDF receipt (${receiptNumber}) is attached.`,
        attachments: [
          {
            filename: `JAGATI-Receipt-${receiptNumber}.pdf`,
            content: pdfBase64,
          },
        ],
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      return jsonResponse(
        { error: `Failed to send receipt via Resend (${resendRes.status}): ${errText}` },
        502
      );
    }

    const { error: saveErr } = await admin
      .from('donations')
      .update({
        status: 'verified',
        receipt_number: receiptNumber,
        verified_at: nowIso,
        receipt_sent_at: nowIso,
        utr_number: updatedUtr,
        admin_notes: adminNotes,
      })
      .eq('id', donationId);

    if (saveErr) {
      return jsonResponse({ error: 'Receipt emailed, but failed to update database record.' }, 500);
    }

    return jsonResponse({
      ok: true,
      status: 'verified',
      emailed: true,
      receipt_number: receiptNumber,
    });
  } catch (err) {
    return jsonResponse(
      { error: err instanceof Error ? err.message : 'Unexpected server error' },
      500
    );
  }
});
