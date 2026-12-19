import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND, PROGRAMMES } from '../data/siteData';
import { EXPO_OUT } from './motionConfig';
import { ThemeToggle } from './ThemeToggle';

interface NavDropdownItem {
  label: string;
  to: string;
  code?: string;
}

const WHO_WE_ARE_LINKS: NavDropdownItem[] = [
  { label: 'Overview & ESG Alignment', to: '/who-we-are', code: '01' },
  { label: 'Our Vision & Mission', to: '/who-we-are#vision-mission', code: '02' },
  { label: 'Core Values & Approach', to: '/who-we-are#values-approach', code: '03' },
  { label: 'Board of Trustees', to: '/who-we-are#trustees', code: '04' },
  { label: 'Executive & Field Team', to: '/who-we-are#team', code: '05' },
];

const WORK_LINKS: NavDropdownItem[] = [
  { label: 'Institutional & CSR Partnerships', to: '/work-with-us?track=partnership', code: '01' },
  { label: 'Volunteer Programme', to: '/work-with-us?track=volunteer', code: '02' },
  { label: 'Academic & Field Internships', to: '/work-with-us?track=internship', code: '03' },
];

const GALLERY_LINKS: NavDropdownItem[] = [
  { label: 'Photos', to: '/gallery#photos' },
  { label: 'Videos', to: '/gallery#videos' },
  { label: 'News & Updates', to: '/news-room' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const routeKey = `${location.pathname}${location.hash}${location.search}`;
  const [openMenu, setOpenMenu] = useState<{
    key: string;
    menu: 'who' | 'prog' | 'gallery' | 'work';
  } | null>(null);
  const [mobileOpenKey, setMobileOpenKey] = useState<string | null>(null);

  const activeMenu = openMenu?.key === routeKey ? openMenu.menu : null;
  const mobileOpen = mobileOpenKey === routeKey;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      onMouseLeave={() => setOpenMenu(null)}
      className={`sticky top-0 z-40 w-full [transform:translateZ(0)] transition-colors duration-300 ${
        scrolled
          ? 'bg-canvas/95 backdrop-blur-md border-b border-rule'
          : 'bg-canvas border-b border-rule'
      }`}
    >
      {/* Top utility status bar - full viewport width */}
      <div className="hidden lg:block border-b border-ocean bg-ocean text-white">
        <div className="w-full px-6 lg:px-10 xl:px-14 py-1.5 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-white font-medium">
              <span className="h-1.5 w-1.5 bg-saffron inline-block" />
              PUBLIC CHARITABLE TRUST // ODISHA & PAN-INDIA
            </span>
            <span className="text-white/90">12AB & 80G CERTIFIED</span>
            <span className="text-white/85">NITI AAYOG NGO DARPAN</span>
          </div>
          <div className="flex items-center gap-5 text-white/95">
            <a
              href={`mailto:${BRAND.email}`}
              className="hover:text-saffron transition-colors"
            >
              {BRAND.email}
            </a>
            <span className="text-white/35">|</span>
            <a
              href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
              className="hover:text-saffron transition-colors"
            >
              {BRAND.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar - full viewport width */}
      <div className="w-full px-4 sm:px-6 lg:px-6 xl:px-8 2xl:px-14 flex items-center justify-between gap-2 h-[76px] bg-surface transition-colors">
        {/* Brand Lockup */}
        <Link
          to="/"
          className="flex items-center gap-2.5 2xl:gap-3 group focus:outline-none shrink-0"
        >
          <div className="relative h-11 2xl:h-12 w-[80px] sm:w-[88px] xl:w-[88px] 2xl:w-[100px] overflow-hidden border border-rule bg-white p-0.5 transition-colors group-hover:border-ocean shrink-0">
            <img
              src={BRAND.logoUrl}
              alt="JAGATI Foundation"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="hidden sm:flex lg:hidden xl:flex flex-col leading-none whitespace-nowrap">
            <span className="font-display text-sm 2xl:text-base font-bold tracking-[0.04em] 2xl:tracking-[0.05em] uppercase text-ink">
              JAGATI Foundation
            </span>
            <span className="font-mono text-[9px] 2xl:text-[10px] tracking-[0.03em] 2xl:tracking-[0.05em] text-ocean mt-1 font-medium">
              {BRAND.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5 2xl:gap-1 whitespace-nowrap">
          <Link
            to="/"
            className={`relative px-2 xl:px-2.5 2xl:px-3.5 py-2 font-display text-[11.5px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.06em] 2xl:tracking-[0.08em] whitespace-nowrap transition-colors ${
              isActive('/') ? 'text-emerald' : 'text-ink hover:text-emerald'
            }`}
          >
            Home
            {isActive('/') && (
              <motion.span
                layoutId="nav-active-bar"
                className="absolute bottom-0 left-2 xl:left-2.5 2xl:left-3.5 right-2 xl:right-2.5 2xl:right-3.5 h-[2px] bg-saffron"
              />
            )}
          </Link>

          {/* Who We Are */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu({ key: routeKey, menu: 'who' })}
          >
            <Link
              to="/who-we-are"
              className={`relative flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3.5 py-2 font-display text-[11.5px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.06em] 2xl:tracking-[0.08em] whitespace-nowrap transition-colors ${
                isActive('/who-we-are') ? 'text-emerald' : 'text-ink hover:text-emerald'
              }`}
            >
              Who We Are
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                  activeMenu === 'who' ? 'rotate-180' : ''
                }`}
              />
              {isActive('/who-we-are') && (
                <motion.span
                  layoutId="nav-active-bar"
                  className="absolute bottom-0 left-2 xl:left-2.5 2xl:left-3.5 right-2 xl:right-2.5 2xl:right-3.5 h-[2px] bg-saffron"
                />
              )}
            </Link>
          </div>

          {/* Programmes */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu({ key: routeKey, menu: 'prog' })}
          >
            <Link
              to="/programmes"
              className={`relative flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3.5 py-2 font-display text-[11.5px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.06em] 2xl:tracking-[0.08em] whitespace-nowrap transition-colors ${
                isActive('/programmes') ? 'text-emerald' : 'text-ink hover:text-emerald'
              }`}
            >
              Programmes
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                  activeMenu === 'prog' ? 'rotate-180' : ''
                }`}
              />
              {isActive('/programmes') && (
                <motion.span
                  layoutId="nav-active-bar"
                  className="absolute bottom-0 left-2 xl:left-2.5 2xl:left-3.5 right-2 xl:right-2.5 2xl:right-3.5 h-[2px] bg-saffron"
                />
              )}
            </Link>
          </div>

          {/* Gallery (Photos, Videos & News) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu({ key: routeKey, menu: 'gallery' })}
          >
            <Link
              to="/gallery"
              className={`relative flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3.5 py-2 font-display text-[11.5px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.06em] 2xl:tracking-[0.08em] whitespace-nowrap transition-colors ${
                isActive('/gallery') || isActive('/news-room')
                  ? 'text-emerald'
                  : 'text-ink hover:text-emerald'
              }`}
            >
              Gallery
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                  activeMenu === 'gallery' ? 'rotate-180' : ''
                }`}
              />
              {(isActive('/gallery') || isActive('/news-room')) && (
                <motion.span
                  layoutId="nav-active-bar"
                  className="absolute bottom-0 left-2 xl:left-2.5 2xl:left-3.5 right-2 xl:right-2.5 2xl:right-3.5 h-[2px] bg-saffron"
                />
              )}
            </Link>
          </div>

          {/* Work With Us */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu({ key: routeKey, menu: 'work' })}
          >
            <Link
              to="/work-with-us"
              className={`relative flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3.5 py-2 font-display text-[11.5px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.06em] 2xl:tracking-[0.08em] whitespace-nowrap transition-colors ${
                isActive('/work-with-us') ? 'text-emerald' : 'text-ink hover:text-emerald'
              }`}
            >
              Work With Us
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                  activeMenu === 'work' ? 'rotate-180' : ''
                }`}
              />
              {isActive('/work-with-us') && (
                <motion.span
                  layoutId="nav-active-bar"
                  className="absolute bottom-0 left-2 xl:left-2.5 2xl:left-3.5 right-2 xl:right-2.5 2xl:right-3.5 h-[2px] bg-saffron"
                />
              )}
            </Link>
          </div>

          <Link
            to="/contact"
            onMouseEnter={() => setOpenMenu(null)}
            className={`relative px-2 xl:px-2.5 2xl:px-3.5 py-2 font-display text-[11.5px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.06em] 2xl:tracking-[0.08em] whitespace-nowrap transition-colors ${
              isActive('/contact') ? 'text-emerald' : 'text-ink hover:text-emerald'
            }`}
          >
            Contact Us
            {isActive('/contact') && (
              <motion.span
                layoutId="nav-active-bar"
                className="absolute bottom-0 left-2 xl:left-2.5 2xl:left-3.5 right-2 xl:right-2.5 2xl:right-3.5 h-[2px] bg-saffron"
              />
            )}
          </Link>
        </nav>

        {/* Primary CTA + Theme Toggle + Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 2xl:gap-3 shrink-0">
          <ThemeToggle />

          <Link
            to="/donate"
            className="relative inline-flex items-center justify-center bg-saffron px-3.5 sm:px-4 2xl:px-5 py-2.5 font-display text-xs 2xl:text-[13px] font-semibold uppercase tracking-[0.1em] 2xl:tracking-[0.12em] whitespace-nowrap text-white border border-saffron transition-colors hover:bg-emerald hover:border-emerald"
          >
            Donate Us
          </Link>

          <button
            type="button"
            onClick={() =>
              setMobileOpenKey((prev) => (prev === routeKey ? null : routeKey))
            }
            aria-label="Toggle Menu"
            className="lg:hidden flex h-10 w-10 items-center justify-center border border-rule bg-surface text-ink hover:border-obsidian transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Architectural Mega-Dropdown */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EXPO_OUT }}
            className="hidden lg:block absolute left-0 right-0 top-full border-b border-rule bg-surface shadow-lg"
          >
            <div className="w-full px-6 lg:px-10 xl:px-14 py-7">
              {activeMenu === 'who' && (
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-4 border-r border-rule pr-6">
                    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-saffron">
                      INSTITUTIONAL CHARTER
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-ink">
                      Grounded in Ethics, Science & Grassroots Ownership
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      Explore JAGATI Foundation’s vision, mission, core values, board of trustees, and field leadership team.
                    </p>
                  </div>
                  <div className="col-span-8 grid grid-cols-2 gap-3">
                    {WHO_WE_ARE_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="group flex items-center justify-between border border-rule px-4 py-3 hover:border-emerald hover:bg-canvas transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-saffron">{item.code}</span>
                          <span className="font-display text-sm font-semibold text-ink group-hover:text-emerald">
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-emerald group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {activeMenu === 'prog' && (
                <div>
                  <div className="mb-4 flex items-center justify-between border-b border-rule pb-3">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-saffron">
                        07 THEMATIC INITIATIVES
                      </span>
                      <h3 className="font-display text-lg font-bold text-ink">
                        Integrated Action Frameworks Across Rural & Tribal India
                      </h3>
                    </div>
                    <Link
                      to="/programmes"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-emerald hover:text-saffron"
                    >
                      View All Programmes <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {PROGRAMMES.map((prog) => (
                      <Link
                        key={prog.slug}
                        to={`/programmes/${prog.slug}`}
                        className="group border border-rule p-3.5 hover:border-emerald hover:bg-canvas transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-medium px-1.5 py-0.5 bg-obsidian text-canvas">
                            {prog.code}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted group-hover:text-saffron transition-colors" />
                        </div>
                        <div className="mt-2.5 font-display text-sm font-bold text-ink group-hover:text-emerald leading-snug">
                          {prog.shortTitle}
                        </div>
                        <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                          {prog.components.length} Key Components
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {activeMenu === 'gallery' && (
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-4 border-r border-rule pr-6">
                    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-saffron">
                      VISUAL ARCHIVE & DISPATCHES
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-ink">
                      Field Photos, Community Videos & Latest News
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      Explore grassroots photographs, field video stories, and recent news updates from JAGATI Foundation.
                    </p>
                  </div>
                  <div className="col-span-8 grid grid-cols-3 gap-3">
                    {GALLERY_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="group flex flex-col justify-between border border-rule p-4 hover:border-emerald hover:bg-canvas transition-colors"
                      >
                        <div className="flex items-center justify-end">
                          <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-emerald" />
                        </div>
                        <div className="mt-4 font-display text-sm font-bold text-ink group-hover:text-emerald">
                          {item.label}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {activeMenu === 'work' && (
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-4 border-r border-rule pr-6">
                    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-saffron">
                      COLLABORATE WITH JAGATI
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-ink">
                      Co-Create Measurable, ESG-Aligned Impact
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      Join us as a CSR partner, institutional collaborator, grassroots volunteer, or field research intern.
                    </p>
                  </div>
                  <div className="col-span-8 grid grid-cols-3 gap-3">
                    {WORK_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="group flex flex-col justify-between border border-rule p-4 hover:border-emerald hover:bg-canvas transition-colors"
                      >
                        <div className="flex items-center justify-end">
                          <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-emerald" />
                        </div>
                        <div className="mt-4 font-display text-sm font-bold text-ink group-hover:text-emerald">
                          {item.label}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EXPO_OUT }}
            className="lg:hidden overflow-hidden border-t border-rule bg-surface"
          >
            <div className="px-4 py-5 space-y-2 max-h-[80vh] overflow-y-auto">
              {[
                { label: 'Home', to: '/' },
                { label: 'Who We Are', to: '/who-we-are' },
                { label: 'Programmes', to: '/programmes' },
                { label: 'Gallery (Photos & Videos)', to: '/gallery' },
                { label: 'News & Updates', to: '/news-room' },
                { label: 'Work With Us', to: '/work-with-us' },
                { label: 'Contact Us', to: '/contact' },
                { label: 'Donate Us', to: '/donate' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center justify-between border border-rule px-4 py-3 font-display text-sm font-semibold uppercase tracking-[0.08em] text-ink hover:border-emerald hover:bg-canvas"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-saffron" />
                </Link>
              ))}
              <div className="pt-3 border-t border-rule font-mono text-xs text-ink-muted space-y-1">
                <div>{BRAND.email}</div>
                <div>{BRAND.phone}</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
