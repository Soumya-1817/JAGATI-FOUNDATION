import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, PROGRAMMES } from '../data/siteData';
import { SocialIcon } from './SocialIcon';
import { TribalDivider } from './HeritageBorders';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-0 isolate bg-surface text-ink">
      {/* Community Celebration Tribal Divider directly above Footer Compliance Strip */}
      <TribalDivider variant="celebration" />

      {/* Statutory Verification Strip in Deep Blue */}
      <div className="bg-ocean text-white">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-4 flex items-center justify-between gap-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white font-semibold flex items-center gap-2">
            <span className="h-2 w-2 bg-saffron inline-block" />
            <span>STATUTORY COMPLIANCE // VERIFIED PUBLIC CHARITABLE TRUST</span>
          </div>
        </div>
      </div>

      {/* Triad Brand Accent Strip */}
      <div className="grid grid-cols-3 h-[4px]">
        <div className="bg-emerald" />
        <div className="bg-saffron" />
        <div className="bg-ocean" />
      </div>

      {/* Main White-First Footer Grid */}
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 bg-surface">
        {/* Column 1: Brand & Official Social Logos */}
        <div className="lg:col-span-4 space-y-5">
          <div className="inline-block border border-rule bg-white p-2">
            <img
              src={BRAND.logoUrl}
              alt="JAGATI Foundation Logo"
              className="h-14 w-auto object-contain"
            />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold tracking-[0.04em] uppercase text-ink">
              {BRAND.name}
            </h3>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-saffron font-semibold">
              {BRAND.tagline}
            </p>
            <p className="mt-3 text-sm text-ink-muted leading-relaxed max-w-sm">
              Joint Action For Growth And Transformative Initiatives (JAGATI) Foundation is a public charitable trust advancing inclusive, climate-resilient, and community-led development across India.
            </p>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ocean font-semibold mb-2.5">
              FOLLOW US
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {BRAND.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="inline-flex items-center gap-2 border border-rule bg-canvas px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink font-medium hover:border-ocean hover:bg-ocean hover:text-white transition-colors"
                >
                  <SocialIcon label={s.label} />
                  <span>{s.label === 'X (Twitter)' ? 'X' : s.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="lg:col-span-2 space-y-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald font-semibold">
            QUICK LINKS
          </div>
          <ul className="space-y-2.5 text-sm font-medium">
            {[
              { label: 'Home', to: '/' },
              { label: 'Who We Are', to: '/who-we-are' },
              { label: 'Board of Trustees', to: '/who-we-are#trustees' },
              { label: 'Our Programmes', to: '/programmes' },
              { label: 'Gallery (Photos & Videos)', to: '/gallery' },
              { label: 'News & Updates', to: '/news-room' },
              { label: 'Work With Us', to: '/work-with-us' },
              { label: 'Donate Us', to: '/donate' },
              { label: 'Contact Us', to: '/contact' },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-ink-muted hover:text-saffron hover:pl-1.5 transition-all inline-block"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Thematic Initiatives */}
        <div className="lg:col-span-3 space-y-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ocean font-semibold">
            THEMATIC PILLARS
          </div>
          <ul className="space-y-2.5 text-sm">
            {PROGRAMMES.map((p) => (
              <li key={p.slug}>
                <Link
                  to={`/programmes/${p.slug}`}
                  className="group flex items-baseline gap-2.5 text-ink-muted hover:text-ink transition-colors font-medium"
                >
                  <span className="font-mono text-[10px] text-saffron shrink-0 whitespace-nowrap w-14 font-semibold">
                    {p.code}
                  </span>
                  <span className="group-hover:underline underline-offset-4">
                    {p.shortTitle}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact & Exact Google Map Preview */}
        <div className="lg:col-span-3 space-y-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-saffron font-semibold">
            CONTACT & DIRECTIONS
          </div>
          <div className="border border-ocean dark:border-[#242933] border-t-4 dark:border-t-ocean bg-ocean dark:bg-[#14171d] text-white overflow-hidden transition-colors">
            {/* Live Google Map Preview of 20°18'14.5"N 85°50'50.5"E */}
            <div className="h-36 w-full bg-white border-b border-white/20">
              <iframe
                title="JAGATI Foundation Office Map Preview (20°18'14.5 N 85°50'50.5 E)"
                src={BRAND.mapEmbedUrl}
                className="h-full w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="p-4 space-y-3 text-sm">
              <div className="flex items-start gap-2.5 text-white/95">
                <MapPin className="h-4 w-4 text-saffron shrink-0 mt-0.5" />
                <div className="leading-relaxed text-xs">
                  {BRAND.address.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <Mail className="h-4 w-4 text-saffron shrink-0" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-white hover:text-saffron underline underline-offset-4"
                >
                  {BRAND.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <Phone className="h-4 w-4 text-saffron shrink-0" />
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                  className="text-white hover:text-saffron"
                >
                  {BRAND.phone}
                </a>
              </div>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 flex items-center justify-center border border-saffron bg-saffron px-3.5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-ocean hover:border-white transition-colors"
              >
                Get Directions // V.S.S. Nagar
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Transparent Media Note Bar (adapts between translucent black/white across Light & Dark modes) */}
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-3 bg-black/[0.04] dark:bg-white/[0.06] backdrop-blur-sm border-t border-rule/80 text-xs text-ink-muted">
        <span className="font-semibold text-ink">Visual Notice:</span> Hero showcase visuals are AI-enhanced presentations created exclusively from JAGATI Foundation’s own original field photographs; all gallery, programme, and news photos remain original unedited photographs.
      </div>

      {/* Bottom Legal Bar in Deep Forest Green */}
      <div className="bg-emerald text-white">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 sm:pr-44 lg:pr-48 xl:pr-52 py-4 pb-16 sm:pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/90">
          <div>
            © {CURRENT_YEAR} {BRAND.name} ({BRAND.fullName}). All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.12em]">
            <Link to="/privacy-policy" className="hover:text-saffron transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-saffron transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/cookies-policy" className="hover:text-saffron transition-colors">
              Cookies Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
