import { createClient } from 'npm:@supabase/supabase-js@2';
import { PDFDocument, StandardFonts, rgb } from 'npm:pdf-lib@1.17.1';
import { corsHeaders, jsonResponse } from '../_shared/cors.ts';
import { JAGATI_LOGO_BASE64 } from './logoData.ts';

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

function base64ToUint8(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!word) continue;
    if ((current + ' ' + word).trim().length > maxChars) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : ['—'];
}

const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function twoDigitsToWords(n: number): string {
  if (n < 20) return ONES[n];
  return `${TENS[Math.floor(n / 10)]}${n % 10 ? ` ${ONES[n % 10]}` : ''}`;
}

function threeDigitsToWords(n: number): string {
  if (n === 0) return '';
  if (n < 100) return twoDigitsToWords(n);
  const hundreds = Math.floor(n / 100);
  const rem = n % 100;
  return `${ONES[hundreds]} Hundred${rem ? ` ${twoDigitsToWords(rem)}` : ''}`;
}

function amountToIndianWords(amount: number): string {
  const num = Math.floor(Math.abs(amount));
  if (num === 0) return 'Rupees Zero Only';
  const parts: string[] = [];
  const crore = Math.floor(num / 10000000);
  const lakh = Math.floor((num % 10000000) / 100000);
  const thousand = Math.floor((num % 100000) / 1000);
  const rest = num % 1000;

  if (crore) parts.push(`${threeDigitsToWords(crore)} Crore`);
  if (lakh) parts.push(`${twoDigitsToWords(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigitsToWords(thousand)} Thousand`);
  if (rest) parts.push(threeDigitsToWords(rest));

  return `Rupees ${parts.join(' ')} Only`;
}

async function generateA4ReceiptPdf(
  donation: DonationRecord,
  receiptNumber: string
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4 portrait

  const serifRegular = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const serifBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const serifItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);
  const monoBold = await pdfDoc.embedFont(StandardFonts.CourierBold);

  const logoImage = await pdfDoc.embedJpg(base64ToUint8(JAGATI_LOGO_BASE64));

  const emerald = rgb(14 / 255, 77 / 255, 53 / 255);
  const ocean = rgb(11 / 255, 79 / 255, 122 / 255);
  const saffron = rgb(214 / 255, 92 / 255, 22 / 255);
  const ink = rgb(20 / 255, 26 / 255, 24 / 255);
  const muted = rgb(88 / 255, 96 / 255, 92 / 255);
  const borderColor = rgb(200 / 255, 208 / 255, 212 / 255);
  const tintBg = rgb(247 / 255, 248 / 255, 246 / 255);
  const altRowBg = rgb(251 / 255, 251 / 255, 250 / 255);

  const { width, height } = page.getSize();

  // Double Architectural Border
  page.drawRectangle({
    x: 28,
    y: 28,
    width: width - 56,
    height: height - 56,
    borderColor: emerald,
    borderWidth: 1.6,
  });
  page.drawRectangle({
    x: 34,
    y: 34,
    width: width - 68,
    height: height - 68,
    borderColor: borderColor,
    borderWidth: 0.7,
  });

  // Top formal accent bar
  const barWidth = (width - 68) / 3;
  page.drawRectangle({ x: 34, y: height - 40, width: barWidth, height: 6, color: saffron });
  page.drawRectangle({ x: 34 + barWidth, y: height - 40, width: barWidth, height: 6, color: emerald });
  page.drawRectangle({ x: 34 + barWidth * 2, y: height - 40, width: barWidth, height: 6, color: ocean });

  // Framed Official Logo on top-left
  const logoDrawW = 114;
  const logoDrawH = (logoImage.height / logoImage.width) * logoDrawW;
  const logoBoxY = height - 64 - logoDrawH;
  page.drawRectangle({
    x: 50,
    y: logoBoxY - 4,
    width: logoDrawW + 8,
    height: logoDrawH + 8,
    color: rgb(1, 1, 1),
    borderColor: borderColor,
    borderWidth: 0.7,
  });
  page.drawImage(logoImage, {
    x: 54,
    y: logoBoxY,
    width: logoDrawW,
    height: logoDrawH,
  });

  // Institutional Letterhead Title beside logo
  const headX = 182;
  page.drawText('JAGATI FOUNDATION', {
    x: headX,
    y: height - 74,
    size: 20,
    font: serifBold,
    color: emerald,
  });
  page.drawText('Joint Action For Growth And Transformative Initiatives', {
    x: headX,
    y: height - 90,
    size: 10,
    font: serifItalic,
    color: ink,
  });
  page.drawText('Public Charitable Trust · Regd. Office: G/L-36, First Floor, V.S.S. Nagar', {
    x: headX,
    y: height - 104,
    size: 8.6,
    font: serifRegular,
    color: muted,
  });
  page.drawText('Bhubaneswar - 751007, Odisha, India  |  contact@jagatifoundation.org  |  +91 7008756629', {
    x: headX,
    y: height - 116,
    size: 8.4,
    font: serifRegular,
    color: ocean,
  });

  // Double horizontal rule under letterhead
  const divY = height - 134;
  page.drawLine({ start: { x: 50, y: divY }, end: { x: width - 50, y: divY }, thickness: 1.2, color: emerald });
  page.drawLine({ start: { x: 50, y: divY - 3 }, end: { x: width - 50, y: divY - 3 }, thickness: 0.6, color: saffron });

  // Formal Banner Title
  const bannerY = height - 178;
  page.drawRectangle({
    x: 50,
    y: bannerY,
    width: width - 100,
    height: 30,
    color: tintBg,
    borderColor: borderColor,
    borderWidth: 0.8,
  });
  const docTitle = 'OFFICIAL CONTRIBUTION RECEIPT';
  const titleWidth = serifBold.widthOfTextAtSize(docTitle, 13);
  page.drawText(docTitle, {
    x: (width - titleWidth) / 2,
    y: bannerY + 10,
    size: 13,
    font: serifBold,
    color: ink,
  });

  // Reference Metadata Strip
  const issuedDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const metaY1 = bannerY - 22;
  const metaY2 = bannerY - 38;

  page.drawText('RECEIPT NO.:', { x: 50, y: metaY1, size: 9, font: serifBold, color: muted });
  page.drawText(receiptNumber, { x: 125, y: metaY1, size: 10, font: monoBold, color: ocean });
  page.drawText('DATE OF ISSUE:', { x: 355, y: metaY1, size: 9, font: serifBold, color: muted });
  page.drawText(issuedDate, { x: 440, y: metaY1, size: 9.5, font: serifBold, color: ink });

  page.drawText('PAYMENT MODE:', { x: 50, y: metaY2, size: 9, font: serifBold, color: muted });
  page.drawText('UPI / Digital Bank Transfer', { x: 135, y: metaY2, size: 9.5, font: serifRegular, color: ink });
  page.drawText('PAYMENT DATE:', { x: 355, y: metaY2, size: 9, font: serifBold, color: muted });
  page.drawText(donation.payment_date, { x: 440, y: metaY2, size: 9.5, font: serifBold, color: ink });

  // Opening Formal Acknowledgement Statement
  let y = metaY2 - 28;
  const donorDisplayName = donation.donor_name || 'Valued Supporter';
  const amountWords = amountToIndianWords(Number(donation.amount));
  const formattedAmt = Number(donation.amount).toLocaleString('en-IN');

  const openingStmt = `Received with sincere gratitude from ${donorDisplayName}, the sum of INR ${formattedAmt}.00 (${amountWords}) as a voluntary contribution in support of JAGATI Foundation's social development programmes.`;
  for (const line of wrapLines(openingStmt, 84)) {
    page.drawText(line, { x: 50, y, size: 10.8, font: serifRegular, color: ink });
    y -= 16;
  }

  // Formal Structured Contribution Ledger Table
  y -= 12;
  const tableX = 50;
  const tableW = width - 100;
  const labelW = 178;

  const tableRows: Array<{ label: string; value: string; mono?: boolean; highlight?: boolean }> = [
    { label: 'Donor Full Name', value: donorDisplayName },
    { label: 'Verified Email Address', value: donation.donor_email || 'Not provided' },
    { label: 'Mailing Address', value: donation.donor_address || 'Not provided' },
  ];
  if (donation.donor_phone) {
    tableRows.push({ label: 'Contact Number', value: donation.donor_phone });
  }
  if (donation.donor_pan) {
    tableRows.push({ label: 'Donor PAN (80G Ref.)', value: donation.donor_pan, mono: true });
  }
  tableRows.push(
    {
      label: 'Contribution Amount',
      value: `INR ${formattedAmt}.00  (${amountWords})`,
      highlight: true,
    },
    { label: 'Designated Programme', value: donation.impact_area },
    { label: 'Transaction / UTR Ref.', value: donation.utr_number, mono: true },
    { label: 'Verification Status', value: 'Confirmed & Reconciled Against Trust Account' }
  );

  // Compute dynamic heights
  const preparedRows = tableRows.map((row) => {
    const lines = wrapLines(row.value, 50);
    const heightNeeded = lines.length > 1 ? 16 + lines.length * 13 : 25;
    return { ...row, lines, heightNeeded };
  });

  const totalTableHeight = preparedRows.reduce((acc, r) => acc + r.heightNeeded, 0);
  const tableTop = y;

  // Draw rows
  let cursorY = tableTop;
  preparedRows.forEach((row, idx) => {
    const rowBottom = cursorY - row.heightNeeded;
    if (idx % 2 === 1) {
      page.drawRectangle({
        x: tableX,
        y: rowBottom,
        width: tableW,
        height: row.heightNeeded,
        color: altRowBg,
      });
    }
    page.drawLine({
      start: { x: tableX, y: rowBottom },
      end: { x: tableX + tableW, y: rowBottom },
      thickness: 0.5,
      color: borderColor,
    });

    page.drawText(row.label.toUpperCase(), {
      x: tableX + 10,
      y: cursorY - 16,
      size: 8.2,
      font: serifBold,
      color: muted,
    });

    let valY = cursorY - 16;
    for (const ln of row.lines) {
      page.drawText(ln, {
        x: tableX + labelW + 12,
        y: valY,
        size: row.highlight ? 10 : 9.8,
        font: row.mono ? monoBold : row.highlight ? serifBold : serifRegular,
        color: row.highlight ? emerald : ink,
      });
      valY -= 13;
    }
    cursorY = rowBottom;
  });

  // Outer table border & vertical column divider
  page.drawRectangle({
    x: tableX,
    y: tableTop - totalTableHeight,
    width: tableW,
    height: totalTableHeight,
    borderColor: borderColor,
    borderWidth: 0.9,
  });
  page.drawLine({
    start: { x: tableX + labelW, y: tableTop },
    end: { x: tableX + labelW, y: tableTop - totalTableHeight },
    thickness: 0.6,
    color: borderColor,
  });

  // Formal Pledge & Appreciation Box
  const noteTop = tableTop - totalTableHeight - 20;
  const noteLines = wrapLines(
    'Your contribution directly strengthens sustainable rural livelihoods, natural resource management, nutrition, women collectives, and community resilience across India. We deeply value your partnership with JAGATI Foundation.',
    80
  );
  const noteBoxH = 18 + noteLines.length * 14;
  page.drawRectangle({
    x: 50,
    y: noteTop - noteBoxH,
    width: tableW,
    height: noteBoxH,
    color: tintBg,
    borderColor: borderColor,
    borderWidth: 0.7,
  });
  page.drawRectangle({
    x: 50,
    y: noteTop - noteBoxH,
    width: 3,
    height: noteBoxH,
    color: saffron,
  });

  let ny = noteTop - 16;
  for (const nl of noteLines) {
    page.drawText(nl, { x: 64, y: ny, size: 9.8, font: serifItalic, color: ink });
    ny -= 14;
  }

  // Bottom Seal Stamp + Executive Signatory Block
  const stampX = 112;
  const stampY = 98;
  page.drawCircle({ x: stampX, y: stampY, size: 32, borderColor: ocean, borderWidth: 1.4 });
  page.drawCircle({ x: stampX, y: stampY, size: 28, borderColor: emerald, borderWidth: 0.6 });
  page.drawText('JAGATI FOUNDATION', { x: stampX - 31, y: stampY + 8, size: 5.8, font: serifBold, color: ocean });
  page.drawText('VERIFIED', { x: stampX - 18, y: stampY - 2, size: 7.5, font: serifBold, color: emerald });
  page.drawText('BHUBANESWAR', { x: stampX - 24, y: stampY - 12, size: 5.8, font: serifRegular, color: muted });

  page.drawLine({ start: { x: 345, y: 108 }, end: { x: 545, y: 108 }, thickness: 0.9, color: ink });
  page.drawText('Authorized Signatory', { x: 396, y: 94, size: 10.5, font: serifBold, color: ink });
  page.drawText('JAGATI Foundation (Public Charitable Trust)', { x: 356, y: 81, size: 8.8, font: serifItalic, color: muted });

  // Bottom Micro Footer
  page.drawLine({ start: { x: 50, y: 52 }, end: { x: width - 50, y: 52 }, thickness: 0.5, color: borderColor });
  const footerText =
    'This is an official digitally verified contribution receipt issued by JAGATI Foundation. Queries: contact@jagatifoundation.org';
  const fw = serifRegular.widthOfTextAtSize(footerText, 8);
  page.drawText(footerText, {
    x: (width - fw) / 2,
    y: 41,
    size: 8,
    font: serifRegular,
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
        subject: `Official Contribution Receipt (${receiptNumber}) — JAGATI Foundation`,
        html: `
          <div style="font-family: Georgia, 'Times New Roman', serif; max-width: 580px; margin: 0 auto; border: 1px solid #cbd5e1; background: #ffffff; padding: 30px;">
            <div style="border-bottom: 2px solid #0e4d35; padding-bottom: 14px; margin-bottom: 20px;">
              <p style="margin: 0; font-family: sans-serif; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #e06419; font-weight: 700;">JAGATI FOUNDATION // RECEIPT ${receiptNumber}</p>
              <h1 style="margin: 6px 0 0; font-size: 21px; color: #0e4d35;">Official Contribution Receipt</h1>
            </div>
            <p style="font-size: 15px; line-height: 1.7; color: #1e293b;">
              Dear ${donorDisplay},
            </p>
            <p style="font-size: 15px; line-height: 1.7; color: #1e293b;">
              With sincere appreciation, JAGATI Foundation confirms receipt of your contribution of <strong>INR ${Number(
                updatedDonation.amount
              ).toLocaleString('en-IN')}.00</strong> (Reference / UTR: <strong>${updatedUtr}</strong>) designated towards <strong>${
          updatedDonation.impact_area
        }</strong>.
            </p>
            <p style="font-size: 15px; line-height: 1.7; color: #1e293b;">
              Your signed A4 formal receipt PDF is attached to this email for your records.
            </p>
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 22px 0;" />
            <p style="margin: 0; font-size: 12.5px; color: #475569; line-height: 1.6;">
              With warm regards,<br/>
              <strong>JAGATI Foundation (Public Charitable Trust)</strong><br/>
              G/L-36, First Floor, V.S.S. Nagar, Bhubaneswar - 751007, Odisha<br/>
              contact@jagatifoundation.org &middot; www.jagatifoundation.org
            </p>
          </div>
        `,
        text: `Dear ${donorDisplay}, JAGATI Foundation confirms receipt of INR ${updatedDonation.amount}.00 (UTR: ${updatedUtr}) towards ${updatedDonation.impact_area}. Your formal A4 PDF receipt (${receiptNumber}) is attached.`,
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
