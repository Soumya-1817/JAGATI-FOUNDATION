import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { fetchSiteBlock, type SiteContactOverrides } from '../lib/cms';
import {
  ClipReveal,
  InteractiveCursorCanvas,
  SectionTag,
  SharpFrame,
} from '../components/MotionPrimitives';
import { InquiryForm } from '../components/InquiryForm';

export const ContactPage: React.FC = () => {
  const [overrides, setOverrides] = useState<SiteContactOverrides | null>(null);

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
      <section className="relative overflow-hidden bg-header-luminous text-ink border-b border-rule py-14 sm:py-20">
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

      {/* Contact Split */}
      <section className="py-16 sm:py-20 bg-canvas">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details + Interactive Google Map Preview */}
          <div className="lg:col-span-5 space-y-6">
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
                      className="text-sm sm:text-base font-semibold text-emerald hover:text-saffron inline-flex items-center gap-1"
                    >
                      Message on WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </SharpFrame>

            {/* Google Map Preview Card */}
            <SharpFrame className="overflow-hidden border-t-4 border-t-ocean">
              <div className="h-64 w-full bg-white border-b border-rule">
                <iframe
                  title="JAGATI Foundation Office Map - 20°18'14.5 N 85°50'50.5 E"
                  src={BRAND.mapEmbedUrl}
                  className="h-full w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-6 space-y-4 bg-ocean dark:bg-[#14171d] dark:border-t dark:border-t-[#263241] text-white transition-colors">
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
                    className="inline-flex items-center gap-2 bg-saffron px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-ocean transition-colors"
                  >
                    <span>Get Directions (Google Maps)</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={BRAND.mapsSearchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-white/30 bg-white/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white hover:bg-white hover:text-ocean transition-colors"
                  >
                    <span>Pin: 20°18'14.5"N 85°50'50.5"E</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </SharpFrame>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <SharpFrame>
              <InquiryForm />
            </SharpFrame>
          </div>
        </div>
      </section>
    </div>
  );
};
