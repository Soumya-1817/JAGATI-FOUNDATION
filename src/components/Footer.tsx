import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, PROGRAMMES } from '../data/siteData';

const CURRENT_YEAR = new Date().getFullYear();

const SocialIcon: React.FC<{ label: string }> = ({ label }) => {
  const lower = label.toLowerCase();
  if (lower.includes('linkedin')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden>
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }
  if (lower.includes('facebook')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden>
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
      </svg>
    );
  }
  if (lower.includes('instagram')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden>
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface text-ink border-t border-rule">
      {/* Statutory Verification Strip in Deep Blue */}
      <div className="bg-ocean text-white">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white font-semibold flex items-center gap-2">
            <span className="h-2 w-2 bg-saffron inline-block" />
            <span>STATUTORY COMPLIANCE // VERIFIED PUBLIC CHARITABLE TRUST</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {BRAND.statutory.map((badge) => (
              <span
                key={badge}
                className="border border-white/25 bg-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white"
              >
                {badge}
              </span>
            ))}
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
              { label: 'News Room', to: '/news-room' },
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
                className="mt-1 flex items-center justify-between border border-saffron bg-saffron px-3.5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-ocean hover:border-white transition-colors"
              >
                <span>Get Directions // V.S.S. Nagar</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar in Deep Forest Green */}
      <div className="bg-emerald text-white">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 sm:pr-44 lg:pr-48 xl:pr-52 py-4 pb-16 sm:pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/90">
          <div>
            © {CURRENT_YEAR} {BRAND.name} ({BRAND.fullName}). All rights reserved.
          </div>
          <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.12em]">
            <Link to="/privacy-policy" className="hover:text-saffron transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-saffron transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
