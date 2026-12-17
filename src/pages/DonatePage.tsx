import React, { useState } from 'react';
import { ArrowUpRight, Check, Mail, Phone, ShieldCheck } from 'lucide-react';
import { BRAND, DONATE_DATA } from '../data/siteData';
import {
  ClipReveal,
  InteractiveCursorCanvas,
  SectionTag,
  SharpFrame,
  TiltPicture,
} from '../components/MotionPrimitives';

const PRESET_AMOUNTS = [1000, 2500, 5000, 10000, 25000];

export const DonatePage: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState<number>(2500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [selectedCause, setSelectedCause] = useState<string>(DONATE_DATA.causes[0]);
  const [showReceiptGuide, setShowReceiptGuide] = useState(false);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  const effectiveAmount = customAmount ? Number(customAmount) || 0 : selectedAmount;

  const receiptBody = `Hello JAGATI Foundation Team,\n\nI have contributed INR ${effectiveAmount} via UPI Scan & Pay towards:\n"${selectedCause}"\n\nPlease find my transaction details below for an 80G tax-exemption receipt:\n- Donor Name:\n- PAN (required for 80G):\n- Transaction / UTR Reference:\n- Address & Phone:`;

  const receiptMailHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `80G Donation Receipt Request - INR ${effectiveAmount}`
  )}&body=${encodeURIComponent(receiptBody)}`;

  return (
    <div className="bg-canvas">
      {/* Header */}
      <section className="relative overflow-hidden bg-header-luminous text-ink border-b border-rule py-14 sm:py-20">
        <InteractiveCursorCanvas />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-6">
          <SectionTag index="DONATE" label="12AB & 80G CERTIFIED" />
          <ClipReveal>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-ink max-w-4xl">
              Your Contribution Can <span className="text-saffron">Transform Lives.</span>
            </h1>
          </ClipReveal>
          <p className="max-w-3xl text-base sm:text-lg text-ink-muted leading-relaxed">
            {DONATE_DATA.subheadline}
          </p>
        </div>
      </section>

      {/* Main Donation Hub */}
      <section className="py-16 sm:py-20 bg-canvas">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Narrative + Interactive Contribution Configurator */}
          <div className="lg:col-span-7 space-y-8">
            <SharpFrame className="p-6 sm:p-8 space-y-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-saffron">
                CONFIGURE YOUR SUPPORT
              </div>

              {/* Amount Selector */}
              <div className="space-y-3">
                <div className="font-display text-sm font-bold uppercase text-ink">
                  1. Select Contribution Amount (INR)
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {PRESET_AMOUNTS.map((amt) => {
                    const active = !customAmount && selectedAmount === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(amt);
                          setCustomAmount('');
                        }}
                        className={`border py-2.5 font-display text-sm font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-obsidian border-obsidian text-white'
                            : 'bg-canvas border-rule text-ink hover:border-obsidian'
                        }`}
                      >
                        ₹{amt.toLocaleString('en-IN')}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="number"
                  min={100}
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="Or enter custom amount (INR)..."
                  className="w-full border border-rule bg-canvas px-3.5 py-2.5 font-mono text-sm text-ink focus:border-obsidian focus:outline-none"
                />
              </div>

              {/* Cause Selector */}
              <div className="space-y-3 pt-2 border-t border-rule">
                <div className="font-display text-sm font-bold uppercase text-ink">
                  2. Direct Your Impact Area
                </div>
                <div className="space-y-2">
                  {DONATE_DATA.causes.map((cause) => {
                    const selected = selectedCause === cause;
                    return (
                      <button
                        key={cause}
                        type="button"
                        onClick={() => setSelectedCause(cause)}
                        className={`w-full text-left flex items-start gap-3 border p-3.5 text-sm transition-colors cursor-pointer ${
                          selected
                            ? 'border-emerald bg-canvas text-ink font-medium'
                            : 'border-rule bg-surface text-ink-muted hover:border-obsidian/50'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
                            selected
                              ? 'border-emerald bg-emerald text-white'
                              : 'border-rule'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" />}
                        </span>
                        <span>{cause}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </SharpFrame>

            {/* Why Support Narrative */}
            <div className="border border-rule bg-surface p-6 sm:p-8 space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed">
              {DONATE_DATA.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <blockquote className="border-l-4 border-saffron bg-canvas p-4 font-display text-lg font-bold text-ink">
                “{DONATE_DATA.quote}”
              </blockquote>
            </div>
          </div>

          {/* Right Official UPI Scan & Pay + 80G Card */}
          <div className="lg:col-span-5 space-y-6">
            <SharpFrame className="p-6 sm:p-8 space-y-6 border-t-4 border-t-saffron bg-surface">
              <div className="flex items-center justify-between border-b border-rule pb-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ocean font-semibold">
                    OFFICIAL UPI / SCAN & PAY
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-ink">
                    ₹{effectiveAmount.toLocaleString('en-IN')}
                  </div>
                </div>
                <ShieldCheck className="h-6 w-6 text-emerald" />
              </div>

              <TiltPicture className="bg-white p-3 border border-rule mx-auto max-w-[290px] shadow-xs">
                <img
                  src={BRAND.qrCodeUrl}
                  alt="JAGATI Foundation Scan & Pay UPI QR Code"
                  className="w-full h-auto object-contain"
                />
              </TiltPicture>

              <div className="border border-rule bg-canvas p-4 text-xs text-ink-muted space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-saffron font-semibold">
                  SELECTED CAUSE
                </div>
                <div className="text-ink font-medium text-sm">{selectedCause}</div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReceiptGuide((v) => !v)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-saffron px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-emerald transition-colors cursor-pointer"
                >
                  <Mail className="h-4 w-4" />
                  <span>Request 80G Receipt After Payment</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                {showReceiptGuide && (
                  <div className="border border-rule bg-canvas p-4 space-y-3 text-xs text-ink-muted">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ocean font-semibold">
                      80G RECEIPT DETAILS // SEND TO {BRAND.email}
                    </div>
                    <p className="leading-relaxed">
                      Copy the pre-filled details below and send them to{' '}
                      <strong className="text-ink">{BRAND.email}</strong> or WhatsApp ({BRAND.phone}) with your UTR reference and PAN:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(receiptBody);
                          setCopiedReceipt(true);
                          setTimeout(() => setCopiedReceipt(false), 2500);
                        }}
                        className="border border-saffron bg-saffron px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white hover:bg-emerald hover:border-emerald transition-colors cursor-pointer"
                      >
                        {copiedReceipt ? 'Copied Template!' : 'Copy Details'}
                      </button>
                      <a
                        href={receiptMailHref}
                        target="_blank"
                        rel="noreferrer"
                        className="border border-ocean bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ocean hover:bg-ocean hover:text-white transition-colors"
                      >
                        Open Email App
                      </a>
                    </div>
                  </div>
                )}

                <p className="font-mono text-[11px] text-ink-muted text-center leading-relaxed">
                  After scanning & paying, send your UTR reference & PAN to{' '}
                  <span className="text-ink font-medium">{BRAND.email}</span> to receive your official 80G tax-exemption certificate.
                </p>
              </div>
            </SharpFrame>

            <SharpFrame className="p-6 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald">
                CSR & INSTITUTIONAL GRANTS
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                For CSR contributions, institutional grants, NEFT/RTGS bank coordinates, or statutory documents (12AB, 80G, NITI Aayog NGO Darpan), contact us directly:
              </p>
              <div className="pt-2 space-y-1.5 font-mono text-xs text-ink">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-saffron" />
                  <a href={`mailto:${BRAND.email}`} className="hover:text-emerald">
                    {BRAND.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-saffron" />
                  <a
                    href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                    className="hover:text-emerald"
                  >
                    {BRAND.phone}
                  </a>
                </div>
              </div>
            </SharpFrame>
          </div>
        </div>
      </section>
    </div>
  );
};
