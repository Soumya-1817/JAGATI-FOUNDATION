import React from 'react';
import { BRAND } from '../data/siteData';
import {
  ClipReveal,
  InteractiveCursorCanvas,
  SectionTag,
} from '../components/MotionPrimitives';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="bg-canvas">
      <section className="relative overflow-hidden bg-header-luminous text-ink border-b border-rule py-12 sm:py-16">
        <InteractiveCursorCanvas />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-4">
          <SectionTag
            index="LEGAL"
            label={isPrivacy ? 'PRIVACY POLICY' : 'TERMS & CONDITIONS'}
          />
          <ClipReveal>
            <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase text-ink">
              {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
            </h1>
          </ClipReveal>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 max-w-5xl">
          <div className="border border-rule bg-surface p-6 sm:p-10 space-y-6 text-sm sm:text-base text-ink-muted leading-relaxed">
            {isPrivacy ? (
              <>
                <p>
                  JAGATI Foundation website is owned by JAGATI Foundation, which is a data controller of your personal data. We take care of your personal data and undertake to guarantee its confidentiality and security.
                </p>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  Personal Information We Collect
                </h2>
                <p>
                  When you visit the JAGATI Foundation website, we may automatically collect device information such as web browser type, IP address, time zone, and cookies. Additionally, when you submit an inquiry or donation request, we collect the personal details you choose to provide (such as name, email, phone number, organization, or city of residence).
                </p>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  Why Do We Process Your Data?
                </h2>
                <p>
                  We process only minimal user data necessary to maintain website security, respond to partnership, volunteer, internship, or donor inquiries, and issue statutory receipts. Users who are uncertain about mandatory information are welcome to contact us via{' '}
                  <a href={`mailto:${BRAND.email}`} className="text-emerald underline">
                    {BRAND.email}
                  </a>
                  .
                </p>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  Information Security & Contact
                </h2>
                <p>
                  We maintain reasonable administrative, technical, and physical safeguards to protect personal data against unauthorized access or disclosure. For privacy inquiries or rights requests, please write to{' '}
                  <a href={`mailto:${BRAND.email}`} className="text-emerald underline">
                    {BRAND.email}
                  </a>
                  .
                </p>
              </>
            ) : (
              <>
                <p>
                  Welcome to JAGATI Foundation. These terms and conditions outline the rules and regulations for the use of JAGATI Foundation’s website, located at{' '}
                  <span className="text-ink font-medium">{BRAND.website}</span>.
                </p>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  Intellectual Property & License
                </h2>
                <p>
                  Unless otherwise stated, JAGATI Foundation owns the intellectual property rights for material published on this website. You may access content for personal, educational, and non-commercial reference subject to attribution and without republishing, selling, or redistributing materials without permission.
                </p>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  Hyperlinking & External Content
                </h2>
                <p>
                  Government agencies, search engines, news organizations, and accredited educational or charitable institutions may link to our website provided the link is not deceptive and does not falsely imply endorsement. Organizations wishing to request partnership links may contact{' '}
                  <a href={`mailto:${BRAND.email}`} className="text-emerald underline">
                    {BRAND.email}
                  </a>
                  .
                </p>
                <h2 className="font-display text-xl font-bold text-ink pt-2">
                  Disclaimer
                </h2>
                <p>
                  As long as the website and information on the website are provided free of charge, JAGATI Foundation shall not be liable for any indirect loss or damage arising from usage, to the extent permitted under applicable Indian law.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
