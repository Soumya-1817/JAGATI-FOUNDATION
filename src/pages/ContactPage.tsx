import React, { useEffect, useState } from 'react';
import { ChevronDown, HelpCircle, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { fetchSiteBlock, type SiteContactOverrides } from '../lib/cms';
import { SocialIcon } from '../components/SocialIcon';
import {
  ClipReveal,
  InteractiveCursorCanvas,
  SectionTag,
  SharpFrame,
} from '../components/MotionPrimitives';
import { InquiryForm } from '../components/InquiryForm';
import { TribalDivider } from '../components/HeritageBorders';

const CONTACT_FAQS = [
  {
    q: 'How do I receive an official receipt for my UPI donation?',
    a: 'On the Donate page, select "Official Receipt", verify your email address with the 6-digit OTP, scan the official UPI QR code, and enter your UTR/Reference number plus payment date. Once our team confirms your payment in our bank statement, your signed A4 PDF receipt is sent directly to your verified email.',
  },
  {
    q: 'When is a PAN number required on the Donate page?',
    a: 'Your PAN is required only if you opt for a Section 80G tax-exemption certificate (under Income Tax Act Form 10BD rules). If you just want a standard contribution appreciation receipt without claiming 80G, you can choose "No, Basic Receipt" and skip PAN.',
  },
  {
    q: 'Can I donate without sharing my email or personal details?',
    a: 'Yes. For contributions up to ₹2,000, you can choose "Anonymous Gift" with zero personal details. Above ₹2,000 without a receipt, our Direct Contribution mode collects only your Name and City/Address for statutory trust compliance without any Email OTP or PAN.',
  },
  {
    q: 'How can CSR partners, CSOs, or institutions collaborate with JAGATI Foundation?',
    a: 'Use the "Send a Direct Message" form above or visit our Work With Us page to initiate CSR grants, convergence partnerships, volunteer onboarding, or academic internships across Odisha State and across India.',
  },
  {
    q: 'Is my contact information kept private?',
    a: 'Yes. Contact details are stored securely solely for inquiry follow-up, donation verification, and statutory trust recordkeeping — never shared, sold, or used for promotional marketing.',
  },
];

export const ContactPage: React.FC = () => {
  const [overrides, setOverrides] = useState<SiteContactOverrides | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    let active = true;
    void fetchSiteBlock<SiteContactOverrides>('contact_info').then((data) => {
      if (active && data) setOverrides(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const contactEmail = overrides?.email || BRAND.email;
  const contactPhone = overrides?.phone || BRAND.phone;
  const contactAddress =
    overrides?.address && overrides.address.length > 0
      ? overrides.address
      : BRAND.address;
  return (
    <div className="bg-canvas">
      {/* Header */}
      <section className="relative overflow-hidden bg-header-luminous text-ink py-14 sm:py-20">
        <InteractiveCursorCanvas />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-5">
          <SectionTag index="CONTACT" label="GET IN TOUCH" />
          <ClipReveal>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-ink max-w-3xl">
              Connect With <span className="text-emerald">JAGATI Foundation</span>
            </h1>
          </ClipReveal>
          <p className="max-w-2xl text-base sm:text-lg text-ink-muted">
            Headquartered in Bhubaneswar, Odisha with active grassroots engagement across tribal and rural blocks. Reach out for institutional partnerships, field visits, or community support.
          </p>
        </div>
      </section>

      <TribalDivider variant="checks" />

      {/* Contact Split */}
      <section className="py-16 sm:py-20 bg-canvas">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-stretch">
          {/* Contact Details + Interactive Google Map Preview */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <SharpFrame className="p-6 sm:p-8 space-y-6 border-t-4 border-t-emerald">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-saffron font-semibold">
                REGISTERED OFFICE
              </div>
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-emerald shrink-0 mt-0.5" />
                  <div className="text-sm sm:text-base text-ink space-y-0.5">
                    {contactAddress.map((line) => (
                      <div key={line} className="font-medium">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3.5 border-t border-rule pt-4">
                  <Mail className="h-5 w-5 text-teal shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      EMAIL
                    </div>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="text-sm sm:text-base font-semibold text-ink hover:text-saffron"
                    >
                      {contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 border-t border-rule pt-4">
                  <Phone className="h-5 w-5 text-teal shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      PHONE / HELPLINE
                    </div>
                    <a
                      href={`tel:${contactPhone.replace(/\s+/g, '')}`}
                      className="text-sm sm:text-base font-semibold text-ink hover:text-saffron"
                    >
                      {contactPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 border-t border-rule pt-4">
                  <MessageSquare className="h-5 w-5 text-emerald shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      WHATSAPP DESK
                    </div>
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm sm:text-base font-semibold text-emerald hover:text-saffron inline-flex items-center"
                    >
                      Message on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="border-t border-rule pt-5 space-y-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    FOLLOW US ON SOCIAL MEDIA
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {BRAND.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.label}
                        className="inline-flex items-center gap-2 border border-rule bg-canvas px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink font-medium hover:border-ocean hover:bg-ocean hover:text-white transition-colors"
                      >
                        <SocialIcon label={s.label} />
                        <span>{s.label === 'X (Twitter)' ? 'X' : s.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </SharpFrame>

            {/* Google Map Preview Card — Stretches cleanly to match FAQs bottom */}
            <SharpFrame
              className="relative z-0 isolate flex-1 flex flex-col overflow-hidden border-t-4 border-t-ocean"
              contentClassName="flex flex-col flex-1"
            >
              <div className="relative z-0 isolate flex-1 min-h-[280px] w-full overflow-hidden bg-white border-b border-rule">
                <iframe
                  title="JAGATI Foundation Office Map - 20°18'14.5 N 85°50'50.5 E"
                  src={BRAND.mapEmbedUrl}
                  className="h-full w-full min-h-[280px] border-0 block"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="shrink-0 p-6 space-y-4 bg-ocean dark:bg-[#14171d] dark:border-t dark:border-t-[#263241] text-white transition-colors">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-saffron font-semibold">
                    {BRAND.coordinatesLabel}
                  </div>
                  <div className="mt-1.5 font-display text-lg font-bold text-white">
                    G/L-36, First Floor, Near Prabhujee E.M. School
                  </div>
                  <p className="mt-1 text-xs text-white/85">
                    V.S.S. Nagar, Bhubaneswar - 751007, Odisha, INDIA
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center bg-saffron px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-ocean transition-colors"
                  >
                    Get Directions (Google Maps)
                  </a>
                  <a
                    href={BRAND.mapsSearchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center border border-white/30 bg-white/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white hover:bg-white hover:text-ocean transition-colors"
                  >
                    Pin: 20°18'14.5"N 85°50'50.5"E
                  </a>
                </div>
              </div>
            </SharpFrame>
          </div>

          {/* Right Form + FAQs Accordion */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <SharpFrame className="border-t-4 border-t-saffron">
              <InquiryForm bare />
            </SharpFrame>

            <SharpFrame className="p-6 sm:p-8 space-y-5 border-t-4 border-t-ocean">
              <div className="flex items-center gap-2.5">
                <HelpCircle className="h-5 w-5 text-saffron shrink-0" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ocean font-semibold">
                    HELP CENTER // Q&A
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold uppercase text-ink">
                    Frequently Asked Questions
                  </h2>
                </div>
              </div>

              <div className="rounded-lg overflow-hidden divide-y divide-rule border border-rule/80 bg-canvas">
                {CONTACT_FAQS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className={`w-full text-left px-4 sm:px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                          isOpen ? 'bg-surface text-ocean' : 'text-ink hover:bg-surface'
                        }`}
                      >
                        <span className="font-display text-sm sm:text-base font-bold leading-snug">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-saffron' : 'text-ink-muted'
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 sm:px-5 pb-4 pt-1 bg-surface text-xs sm:text-sm text-ink-muted leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </SharpFrame>
          </div>
        </div>
      </section>
    </div>
  );
};
