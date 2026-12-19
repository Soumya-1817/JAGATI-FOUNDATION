import React, { useEffect, useState } from 'react';
import { BRAND } from '../data/siteData';
import { fetchLegalDocument, type LegalDocRecord } from '../lib/cms';
import {
  ClipReveal,
  InteractiveCursorCanvas,
  SectionTag,
} from '../components/MotionPrimitives';

interface LegalPageProps {
  mode: 'privacy' | 'terms' | 'cookies';
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode }) => {
  const [cmsDoc, setCmsDoc] = useState<LegalDocRecord | null>(null);

  useEffect(() => {
    let active = true;
    const slug =
      mode === 'privacy'
        ? 'privacy-policy'
        : mode === 'terms'
        ? 'terms-and-conditions'
        : 'cookies-policy';
    void fetchLegalDocument(slug).then((doc) => {
      if (active) setCmsDoc(doc);
    });
    return () => {
      active = false;
    };
  }, [mode]);

  const fallbackTitle =
    mode === 'privacy'
      ? 'Privacy Policy'
      : mode === 'terms'
      ? 'Terms and Conditions'
      : 'Cookies & Local Storage Policy';

  const badgeLabel =
    mode === 'privacy'
      ? 'PRIVACY POLICY'
      : mode === 'terms'
      ? 'TERMS & CONDITIONS'
      : 'COOKIES POLICY';

  const pageTitle = cmsDoc?.title || fallbackTitle;

  return (
    <div className="bg-canvas">
      <section className="relative overflow-hidden bg-header-luminous text-ink py-12 sm:py-16">
        <InteractiveCursorCanvas />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-4">
          <SectionTag index="LEGAL" label={badgeLabel} />
          <ClipReveal>
            <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase text-ink">
              {pageTitle}
            </h1>
          </ClipReveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            Effective Date: {cmsDoc?.effective_date || '15 January 2026'}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 max-w-5xl">
          <div className="border border-rule bg-surface p-6 sm:p-10 space-y-6 text-sm sm:text-base text-ink-muted leading-relaxed">
            {cmsDoc && cmsDoc.sections.length > 0 ? (
              <>
                {cmsDoc.subtitle && (
                  <p className="text-ink font-medium">{cmsDoc.subtitle}</p>
                )}
                {cmsDoc.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-2">
                    {sec.heading && (
                      <h2 className="font-display text-xl font-bold text-ink pt-2">
                        {sec.heading}
                      </h2>
                    )}
                    <p className="whitespace-pre-line">{sec.body}</p>
                  </div>
                ))}
              </>
            ) : mode === 'privacy' ? (
              <>
                <p>
                  Joint Action For Growth And Transformative Initiatives (JAGATI) Foundation (&ldquo;JAGATI Foundation&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) respects your privacy and handles personal information in accordance with applicable Indian data protection standards, including the Digital Personal Data Protection Act (DPDP), 2023, and Income Tax Act trust recordkeeping mandates.
                </p>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  1. Information We Collect
                </h2>
                <p>
                  When you submit a contact inquiry, collaboration application, or donation record, we collect only the fields you voluntarily provide:
                </p>
                <ul className="list-disc pl-6 space-y-1.5">
                  <li>
                    <strong className="text-ink">Official Receipt Donations:</strong> Full Name, Address, Email Address (verified via 6-digit OTP), PAN (collected only when requesting a Section 80G tax certificate under Form 10BD rules), optional Phone/WhatsApp number, Contribution Amount, Designated Programme, UTR/Transaction Reference, and Payment Date.
                  </li>
                  <li>
                    <strong className="text-ink">Direct (No Receipt) &amp; Anonymous Donations:</strong> For Direct contributions without a receipt, Name and Address/City are recorded solely for statutory accounting under Section 115BBC. Anonymous gifts (up to ₹2,000) require no personal identifying details beyond the transaction reference and payment date.
                  </li>
                  <li>
                    <strong className="text-ink">Inquiries &amp; Partnerships:</strong> Contact details provided on Work With Us or Contact forms.
                  </li>
                </ul>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  2. Purpose &amp; Strict Non-Sharing Commitment
                </h2>
                <p>
                  Your contact information is used strictly to verify UPI/bank contributions, deliver official contribution receipts, file statutory returns/Form 10BD where applicable, and respond to your direct requests. JAGATI Foundation <strong className="text-ink">never sells, rents, or shares donor data</strong> with external marketers or third-party promotional campaigns.
                </p>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  3. Security, Storage &amp; Your Rights
                </h2>
                <p>
                  All submissions are transmitted over encrypted HTTPS/TLS, protected by database Row-Level Security (RLS), and restricted to authorized JAGATI Foundation trustees/administrators. You may request access, correction, or deletion of non-statutory personal data by writing to{' '}
                  <a href={`mailto:${BRAND.email}`} className="text-emerald underline font-medium">
                    {BRAND.email}
                  </a>
                  .
                </p>
              </>
            ) : mode === 'terms' ? (
              <>
                <p>
                  Welcome to the official website of Joint Action For Growth And Transformative Initiatives (JAGATI) Foundation (<span className="text-ink font-medium">{BRAND.website}</span>). By accessing or using this website, you agree to be bound by these Terms and Conditions under Indian law.
                </p>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  1. Intellectual Property &amp; Non-Commercial Use
                </h2>
                <p>
                  Unless otherwise stated, all programme frameworks, research briefs, photographs, logos, and text published on this website belong to JAGATI Foundation. You may cite or reference content for educational, civic, or non-commercial purposes with proper attribution, without reproducing or selling materials commercially.
                </p>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  2. Donations, Bank Verification &amp; Refund Policy
                </h2>
                <p>
                  Contributions made via our official UPI QR code or bank channels support JAGATI Foundation’s non-profit public charitable initiatives. All receipt requests are verified against the Trust’s bank statement prior to issuing and emailing an official receipt. Because donations are applied toward ongoing charitable programmes, voluntary contributions are generally non-refundable; however, if an erroneous duplicate payment occurs, please write to{' '}
                  <a href={`mailto:${BRAND.email}`} className="text-emerald underline font-medium">
                    {BRAND.email}
                  </a>{' '}
                  within 7 days with your UTR reference for resolution.
                </p>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  3. External Links &amp; Governing Jurisdiction
                </h2>
                <p>
                  This website embeds standard location previews (Google Maps) and links to official social media handles. JAGATI Foundation is not responsible for external third-party platforms. Any dispute arising out of website use shall be governed by the laws of India, subject to the jurisdiction of courts in Bhubaneswar, Odisha.
                </p>
              </>
            ) : (
              <>
                <p>
                  This Cookies &amp; Local Storage Policy explains clearly what small technical files and browser storage JAGATI Foundation uses when you browse <span className="text-ink font-medium">{BRAND.website}</span>.
                </p>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  1. Essential Functional Storage Only (No Ad Tracking)
                </h2>
                <p>
                  JAGATI Foundation does <strong className="text-ink">not</strong> use advertising pixels, behavioral profiling, retargeting trackers, or third-party marketing cookies. We store only minimal functional browser data strictly needed for website operation:
                </p>
                <ul className="list-disc pl-6 space-y-1.5">
                  <li>
                    <strong className="text-ink">Theme Preference (<code>jagati-theme</code> in Local Storage):</strong> Remembers whether you selected Light Mode or Dark Mode so pages remain consistent as you browse.
                  </li>
                  <li>
                    <strong className="text-ink">Essential Security &amp; Donation Verification Continuity:</strong> Temporary strictly-necessary browser session state used only during form submission, email OTP verification, and CSRF protection on our server endpoints.
                  </li>
                  <li>
                    <strong className="text-ink">Embedded Map Preview:</strong> The Contact &amp; Footer Google Maps preview may set standard essential Google Maps technical cookies when rendering location tiles.
                  </li>
                </ul>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  2. Managing Your Browser Settings
                </h2>
                <p>
                  You can clear or block cookies and local storage anytime via your browser’s privacy settings. Clearing local storage will simply reset your Light/Dark mode theme preference on your next visit. For questions, contact{' '}
                  <a href={`mailto:${BRAND.email}`} className="text-emerald underline font-medium">
                    {BRAND.email}
                  </a>
                  .
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
