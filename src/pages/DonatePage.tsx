import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  EyeOff,
  FileCheck2,
  HeartHandshake,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { BRAND, DONATE_DATA } from '../data/siteData';
import { extractEdgeError, supabase } from '../lib/supabase';
import { DonationLeafWatermark } from '../components/HeritageBorders';
import {
  ClipReveal,
  InteractiveCursorCanvas,
  SectionTag,
  SharpFrame,
  TiltPicture,
} from '../components/MotionPrimitives';

type DonationMode = 'receipt' | 'direct' | 'anonymous';

const PRESET_AMOUNTS = [1000, 2500, 5000, 10000, 25000];
const ANON_PRESETS = [250, 500, 1000, 1500, 2000];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

function getTodayIsoDate(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

interface SubmissionReceipt {
  id: string;
  mode: DonationMode;
  amount: number;
  utr: string;
  paymentDate: string;
  impactArea: string;
  email?: string;
}

export const DonatePage: React.FC = () => {
  const [mode, setMode] = useState<DonationMode>('receipt');
  const [selectedAmount, setSelectedAmount] = useState<number>(2500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [selectedCause, setSelectedCause] = useState<string>(DONATE_DATA.causes[0]);

  // Donor details
  const [donorName, setDonorName] = useState('');
  const [donorAddress, setDonorAddress] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [needs80g, setNeeds80g] = useState<boolean>(true);
  const [donorPan, setDonorPan] = useState('');

  // Email OTP state (Mode: receipt)
  const [otpId, setOtpId] = useState<string | null>(null);
  const [otpCode, setOtpCode] = useState('');
  const [otpVerifiedEmail, setOtpVerifiedEmail] = useState<string | null>(null);
  const [verificationToken, setVerificationToken] = useState<string | null>(null);
  const [otpSending, setOtpSending] = useState(false);
  const [otpVerifying, setOtpVerifying] = useState(false);
  const [otpCooldown, setOtpCooldown] = useState(0);
  const [otpMessage, setOtpMessage] = useState<string | null>(null);
  const [otpError, setOtpError] = useState<string | null>(null);

  // Payment proof fields
  const [utrNumber, setUtrNumber] = useState('');
  const [paymentDate, setPaymentDate] = useState<string>(getTodayIsoDate);

  // Form submit state
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (otpCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setOtpCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [otpCooldown]);

  const effectiveAmount = customAmount ? Number(customAmount) || 0 : selectedAmount;
  const normalizedEmail = donorEmail.trim().toLowerCase();
  const isEmailValidFormat = EMAIL_REGEX.test(normalizedEmail);
  const isEmailVerified =
    mode === 'receipt' &&
    Boolean(otpVerifiedEmail) &&
    otpVerifiedEmail === normalizedEmail &&
    Boolean(otpId) &&
    Boolean(verificationToken);

  const anonymousLimitExceeded = mode === 'anonymous' && effectiveAmount > 2000;

  const handleModeChange = (nextMode: DonationMode) => {
    setMode(nextMode);
    setSubmitError(null);
    if (nextMode === 'anonymous' && !customAmount && selectedAmount > 2000) {
      setSelectedAmount(1000);
    }
    if (nextMode !== 'anonymous' && !customAmount && selectedAmount < 1000) {
      setSelectedAmount(2500);
    }
  };

  const handleEmailChange = (value: string) => {
    setDonorEmail(value);
    setOtpError(null);
    setOtpMessage(null);
    if (otpVerifiedEmail && value.trim().toLowerCase() !== otpVerifiedEmail) {
      setOtpVerifiedEmail(null);
      setVerificationToken(null);
      setOtpId(null);
      setOtpCode('');
    }
  };

  const handleSendOtp = async () => {
    setOtpError(null);
    setOtpMessage(null);

    if (!isEmailValidFormat) {
      setOtpError('Please enter a valid email address before requesting a code.');
      return;
    }

    setOtpSending(true);
    try {
      const { data, error } = await supabase.functions.invoke('donor-otp', {
        body: { action: 'send', email: normalizedEmail },
      });

      if (error || !data?.ok) {
        const msg = await extractEdgeError(
          error,
          data,
          'Unable to send verification code right now. Please try again.'
        );
        setOtpError(msg);
        return;
      }

      setOtpId(data.otp_id);
      setOtpVerifiedEmail(null);
      setVerificationToken(null);
      setOtpCooldown(60);
      setOtpMessage(`6-digit verification code sent to ${normalizedEmail}. Check Inbox or Spam.`);
    } catch (err) {
      setOtpError(err instanceof Error ? err.message : 'Failed to send verification code.');
    } finally {
      setOtpSending(false);
    }
  };

  const handleVerifyOtp = async () => {
    setOtpError(null);
    setOtpMessage(null);

    if (!otpId) {
      setOtpError('Please request a verification code first.');
      return;
    }
    if (!/^\d{6}$/.test(otpCode.trim())) {
      setOtpError('Enter the exact 6-digit numeric code sent to your email.');
      return;
    }

    setOtpVerifying(true);
    try {
      const { data, error } = await supabase.functions.invoke('donor-otp', {
        body: {
          action: 'verify',
          email: normalizedEmail,
          otp_id: otpId,
          code: otpCode.trim(),
        },
      });

      if (error || !data?.ok) {
        const msg = await extractEdgeError(error, data, 'Invalid verification code.');
        setOtpError(msg);
        return;
      }

      setOtpVerifiedEmail(normalizedEmail);
      setVerificationToken(data.verification_token);
      setOtpMessage('Email verified successfully!');
    } catch (err) {
      setOtpError(err instanceof Error ? err.message : 'Verification failed.');
    } finally {
      setOtpVerifying(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (effectiveAmount < 1) {
      setSubmitError('Please select or enter a valid contribution amount (INR).');
      return;
    }

    if (mode === 'anonymous' && effectiveAmount > 2000) {
      setSubmitError(
        'Anonymous gifts are capped at ₹2,000. Above ₹2,000 please choose Direct Contribution or Official Receipt.'
      );
      return;
    }

    if (mode !== 'anonymous') {
      if (donorName.trim().length < 2) {
        setSubmitError('Please enter your full name.');
        return;
      }
      if (donorAddress.trim().length < 4) {
        setSubmitError('Please enter your residential / city address.');
        return;
      }
    }

    if (mode === 'receipt') {
      if (!isEmailValidFormat) {
        setSubmitError('Please enter a valid email address.');
        return;
      }
      if (!isEmailVerified) {
        setSubmitError('Please verify your email address using the 6-digit OTP first.');
        return;
      }
      const formattedPan = donorPan.trim().toUpperCase();
      if (needs80g && !PAN_REGEX.test(formattedPan)) {
        setSubmitError(
          'Please enter a valid 10-character PAN number (e.g. ABCDE1234F) for 80G certificate.'
        );
        return;
      }
    }

    const cleanUtr = utrNumber.trim().toUpperCase();
    if (!/^[A-Za-z0-9\-/]{6,64}$/.test(cleanUtr)) {
      setSubmitError(
        'Please enter a valid UTR / Transaction / Reference number (6–64 characters).'
      );
      return;
    }

    if (!paymentDate) {
      setSubmitError('Please choose your payment date from the calendar.');
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke('submit-donation', {
        body: {
          mode,
          amount: Math.round(effectiveAmount),
          impact_area: selectedCause,
          donor_name: mode === 'anonymous' ? undefined : donorName.trim(),
          donor_address: mode === 'anonymous' ? undefined : donorAddress.trim(),
          donor_email: mode === 'receipt' ? normalizedEmail : undefined,
          donor_phone:
            mode === 'receipt' && donorPhone.trim() ? donorPhone.trim() : undefined,
          needs_80g: mode === 'receipt' ? needs80g : false,
          donor_pan:
            mode === 'receipt' && needs80g ? donorPan.trim().toUpperCase() : undefined,
          utr_number: cleanUtr,
          payment_date: paymentDate,
          otp_id: mode === 'receipt' ? otpId : undefined,
          verification_token: mode === 'receipt' ? verificationToken : undefined,
        },
      });

      if (error || !data?.ok) {
        const msg = await extractEdgeError(
          error,
          data,
          'Could not submit your contribution details. Please verify your inputs and retry.'
        );
        setSubmitError(msg);
        return;
      }

      setSubmitted({
        id: data.id,
        mode,
        amount: Math.round(effectiveAmount),
        utr: cleanUtr,
        paymentDate,
        impactArea: selectedCause,
        email: mode === 'receipt' ? normalizedEmail : undefined,
      });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Submission error.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setUtrNumber('');
    setOtpCode('');
    setOtpId(null);
    setOtpVerifiedEmail(null);
    setVerificationToken(null);
    setOtpMessage(null);
    setOtpError(null);
    setSubmitError(null);
  };

  const activePresets = mode === 'anonymous' ? ANON_PRESETS : PRESET_AMOUNTS;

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
        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Donor Details & Cause */}
          <div className="lg:col-span-7 space-y-8">
            <SharpFrame className="p-6 sm:p-8 space-y-7">
              <div className="space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-saffron font-semibold">
                  STEP 01 // CHOOSE CONTRIBUTION MODE
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleModeChange('receipt')}
                    className={`border p-3.5 text-left transition-colors cursor-pointer ${
                      mode === 'receipt'
                        ? 'border-ocean bg-ocean text-white'
                        : 'border-rule bg-surface text-ink hover:border-ocean'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <FileCheck2
                        className={`h-4 w-4 ${
                          mode === 'receipt' ? 'text-saffron' : 'text-ocean'
                        }`}
                      />
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] opacity-80">
                        OTP Verified
                      </span>
                    </div>
                    <div className="mt-2 font-display text-xs sm:text-sm font-bold uppercase">
                      Official Receipt
                    </div>
                    <div
                      className={`mt-1 text-[11px] leading-snug ${
                        mode === 'receipt' ? 'text-white/85' : 'text-ink-muted'
                      }`}
                    >
                      80G or appreciation receipt emailed after check
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleModeChange('direct')}
                    className={`border p-3.5 text-left transition-colors cursor-pointer ${
                      mode === 'direct'
                        ? 'border-emerald bg-emerald text-white'
                        : 'border-rule bg-surface text-ink hover:border-emerald'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <HeartHandshake
                        className={`h-4 w-4 ${
                          mode === 'direct' ? 'text-saffron' : 'text-emerald'
                        }`}
                      />
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] opacity-80">
                        No OTP
                      </span>
                    </div>
                    <div className="mt-2 font-display text-xs sm:text-sm font-bold uppercase">
                      Direct (No Receipt)
                    </div>
                    <div
                      className={`mt-1 text-[11px] leading-snug ${
                        mode === 'direct' ? 'text-white/85' : 'text-ink-muted'
                      }`}
                    >
                      Name & city record only; no email verification
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleModeChange('anonymous')}
                    className={`border p-3.5 text-left transition-colors cursor-pointer ${
                      mode === 'anonymous'
                        ? 'border-saffron bg-saffron text-white'
                        : 'border-rule bg-surface text-ink hover:border-saffron'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <EyeOff
                        className={`h-4 w-4 ${
                          mode === 'anonymous' ? 'text-white' : 'text-saffron'
                        }`}
                      />
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] opacity-80">
                        Max ₹2,000
                      </span>
                    </div>
                    <div className="mt-2 font-display text-xs sm:text-sm font-bold uppercase">
                      Anonymous Gift
                    </div>
                    <div
                      className={`mt-1 text-[11px] leading-snug ${
                        mode === 'anonymous' ? 'text-white/90' : 'text-ink-muted'
                      }`}
                    >
                      Zero personal details up to ₹2,000
                    </div>
                  </button>
                </div>
              </div>

              {/* Amount Selector */}
              <div className="space-y-3 pt-4 border-t border-rule">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold uppercase text-ink">
                    1. Select Contribution Amount (INR)
                  </span>
                  {mode === 'anonymous' && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-saffron font-semibold">
                      Capped at ₹2,000
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {activePresets.map((amt) => {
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
                  min={1}
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder={
                    mode === 'anonymous'
                      ? 'Or enter custom amount (₹1 – ₹2,000)...'
                      : 'Or enter custom amount (INR)...'
                  }
                  className="w-full border border-rule bg-canvas px-3.5 py-2.5 font-mono text-sm text-ink focus:border-obsidian focus:outline-none"
                />

                {anonymousLimitExceeded && (
                  <div className="border border-saffron bg-canvas p-3.5 text-xs text-ink flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 text-saffron shrink-0 mt-0.5" />
                      <span>
                        Anonymous contributions are capped at <strong>₹2,000</strong>. Above ₹2,000, please provide your Name & Address for statutory trust records.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleModeChange('direct')}
                      className="shrink-0 bg-saffron px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white cursor-pointer hover:bg-emerald transition-colors"
                    >
                      Switch to Direct
                    </button>
                  </div>
                )}
              </div>

              {/* Cause Selector */}
              <div className="space-y-3 pt-4 border-t border-rule">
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

              {/* Donor Identity Fields (Shown for Receipt & Direct modes) */}
              {mode !== 'anonymous' ? (
                <div className="space-y-5 pt-4 border-t border-rule">
                  <div className="font-display text-sm font-bold uppercase text-ink">
                    3. Donor Details
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        placeholder="Your full legal name"
                        className="w-full border border-rule bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-ocean focus:outline-none"
                      />
                    </div>

                    {mode === 'receipt' ? (
                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                          Mobile / WhatsApp (Optional)
                        </label>
                        <input
                          type="tel"
                          value={donorPhone}
                          onChange={(e) => setDonorPhone(e.target.value)}
                          placeholder="Optional — only for UTR clarification"
                          className="w-full border border-rule bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-ocean focus:outline-none"
                        />
                      </div>
                    ) : (
                      <div className="flex items-end">
                        <div className="w-full border border-rule bg-canvas px-3.5 py-2.5 font-mono text-[11px] text-ink-muted">
                          No email, OTP, mobile, or PAN required in Direct mode.
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                      {mode === 'receipt' ? 'Full Residential / Billing Address *' : 'City / Residential Address *'}
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={donorAddress}
                      onChange={(e) => setDonorAddress(e.target.value)}
                      placeholder="House/Street, City, State, PIN Code"
                      className="w-full border border-rule bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-ocean focus:outline-none resize-none"
                    />
                  </div>

                  {/* Email + 6-Digit OTP Verification (Receipt Mode Only) */}
                  {mode === 'receipt' && (
                    <div className="space-y-4 border border-rule bg-canvas p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-ocean font-semibold">
                          Verified Email Address (For Receipt Delivery) *
                        </label>
                        {isEmailVerified && (
                          <span className="inline-flex items-center gap-1.5 bg-emerald px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Email Verified
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <input
                          type="email"
                          required
                          value={donorEmail}
                          onChange={(e) => handleEmailChange(e.target.value)}
                          placeholder="you@example.com"
                          className="flex-1 border border-rule bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-ocean focus:outline-none"
                        />
                        <button
                          type="button"
                          disabled={otpSending || otpCooldown > 0 || !isEmailValidFormat}
                          onClick={handleSendOtp}
                          className="inline-flex items-center justify-center gap-2 border border-ocean bg-ocean px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-emerald hover:border-emerald disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
                        >
                          <Send className="h-3.5 w-3.5" />
                          <span>
                            {otpSending
                              ? 'Sending...'
                              : otpCooldown > 0
                              ? `Resend (${otpCooldown}s)`
                              : otpId
                              ? 'Resend OTP'
                              : 'Send Email OTP'}
                          </span>
                        </button>
                      </div>

                      {!isEmailValidFormat && donorEmail.trim().length > 0 && (
                        <p className="font-mono text-[11px] text-saffron">
                          Please enter a valid email address (for example: name@gmail.com).
                        </p>
                      )}

                      {otpId && !isEmailVerified && (
                        <div className="pt-2 border-t border-rule flex flex-col sm:flex-row gap-2.5">
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            value={otpCode}
                            onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                            placeholder="Enter 6-digit OTP"
                            className="sm:w-48 border border-rule bg-surface px-3.5 py-2.5 font-mono text-sm tracking-[0.2em] text-ink focus:border-emerald focus:outline-none"
                          />
                          <button
                            type="button"
                            disabled={otpVerifying || otpCode.trim().length !== 6}
                            onClick={handleVerifyOtp}
                            className="inline-flex items-center justify-center gap-2 bg-saffron px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white hover:bg-emerald disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                          >
                            {otpVerifying ? 'Verifying...' : 'Verify OTP'}
                          </button>
                        </div>
                      )}

                      {otpMessage && (
                        <p className="font-mono text-[11px] text-emerald font-medium">
                          {otpMessage}
                        </p>
                      )}
                      {otpError && (
                        <p className="font-mono text-[11px] text-saffron font-medium">
                          {otpError}
                        </p>
                      )}

                      {/* 80G Toggle + PAN */}
                      <div className="pt-3 border-t border-rule space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-display text-xs sm:text-sm font-bold text-ink">
                            Need 80G Tax-Exemption Receipt?
                          </span>
                          <div className="inline-flex border border-rule">
                            <button
                              type="button"
                              onClick={() => setNeeds80g(true)}
                              className={`px-3 py-1 font-mono text-[11px] uppercase cursor-pointer transition-colors ${
                                needs80g
                                  ? 'bg-emerald text-white font-semibold'
                                  : 'bg-surface text-ink-muted hover:text-ink'
                              }`}
                            >
                              Yes (80G)
                            </button>
                            <button
                              type="button"
                              onClick={() => setNeeds80g(false)}
                              className={`px-3 py-1 font-mono text-[11px] uppercase cursor-pointer transition-colors ${
                                !needs80g
                                  ? 'bg-ocean text-white font-semibold'
                                  : 'bg-surface text-ink-muted hover:text-ink'
                              }`}
                            >
                              No, Basic Receipt
                            </button>
                          </div>
                        </div>

                        {needs80g ? (
                          <div>
                            <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                              PAN Number (10 Characters) *
                            </label>
                            <input
                              type="text"
                              maxLength={10}
                              value={donorPan}
                              onChange={(e) => setDonorPan(e.target.value.toUpperCase())}
                              placeholder="ABCDE1234F"
                              className="w-full sm:w-72 border border-rule bg-surface px-3.5 py-2.5 font-mono text-sm uppercase tracking-[0.12em] text-ink focus:border-ocean focus:outline-none"
                            />
                            <p className="mt-1.5 text-[11px] text-ink-muted leading-relaxed">
                              Required under Indian Income Tax Act <strong>Section 80G / Form 10BD</strong> rules so your contribution can be mapped against your PAN for tax-deduction credit.
                            </p>
                          </div>
                        ) : (
                          <p className="text-[11px] text-ink-muted leading-relaxed">
                            PAN skipped — you will receive JAGATI Foundation’s official Appreciation & Payment Confirmation Receipt with your Transaction ID.
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-2.5 border-l-2 border-emerald bg-canvas px-3.5 py-2.5 text-[11px] text-ink-muted leading-relaxed">
                    <Lock className="h-3.5 w-3.5 text-emerald shrink-0 mt-0.5" />
                    <span>
                      Your contact details remain strictly confidential with JAGATI Foundation — never sold, shared, or used for promotional calls or marketing. Records are maintained solely for donation accounting, audit compliance, and issuing your receipt.
                    </span>
                  </div>
                </div>
              ) : (
                <div className="border-l-2 border-saffron bg-canvas p-4 text-xs text-ink-muted leading-relaxed">
                  <strong className="text-ink">Anonymous Mode Active (Up to ₹2,000):</strong>{' '}
                  No Name, Address, Email, Phone, or PAN is collected. Simply scan the UPI QR code on the right and submit your Transaction / UTR Reference and Payment Date for bank reconciliation.
                </div>
              )}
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

          {/* Right Official UPI Scan & Pay (ALWAYS VISIBLE) + UTR Submission */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <SharpFrame className="relative overflow-hidden p-6 sm:p-8 space-y-6 border-t-4 border-t-saffron bg-surface">
              <DonationLeafWatermark className="absolute top-3 right-12 h-16 w-28" />
              <div className="flex items-center justify-between border-b border-rule pb-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ocean font-semibold">
                    STEP 02 // SCAN & PAY VIA UPI
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-ink">
                    ₹{effectiveAmount.toLocaleString('en-IN')}
                  </div>
                </div>
                <ShieldCheck className="h-6 w-6 text-emerald" />
              </div>

              <TiltPicture className="rounded-xl bg-white p-3 border border-rule mx-auto max-w-[260px] shadow-xs">
                <img
                  src={BRAND.qrCodeUrl}
                  alt="JAGATI Foundation Scan & Pay UPI QR Code"
                  decoding="async"
                  className="w-full h-auto object-contain"
                />
              </TiltPicture>

              <div className="border border-rule bg-canvas p-3.5 text-xs text-ink-muted space-y-1">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-saffron font-semibold">
                  SELECTED IMPACT AREA
                </div>
                <div className="text-ink font-medium text-sm">{selectedCause}</div>
              </div>

              {submitted ? (
                <div className="border-2 border-emerald bg-canvas p-5 space-y-4">
                  <div className="flex items-center gap-2.5 text-emerald font-display text-base font-bold uppercase">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <span>Contribution Details Recorded</span>
                  </div>
                  <p className="text-sm text-ink leading-relaxed font-medium">
                    {submitted.mode === 'receipt'
                      ? `After confirming your payment, we will send a receipt to you on your verified email address (${submitted.email}).`
                      : 'Thank you! After verifying your payment in our bank account, your contribution will be logged in our trust records.'}
                  </p>
                  <div className="border-t border-rule pt-3 space-y-1 font-mono text-[11px] text-ink-muted">
                    <div>
                      AMOUNT: <strong className="text-ink">₹{submitted.amount.toLocaleString('en-IN')}</strong>
                    </div>
                    <div>
                      UTR / REF: <strong className="text-ink">{submitted.utr}</strong>
                    </div>
                    <div>
                      PAYMENT DATE: <strong className="text-ink">{submitted.paymentDate}</strong>
                    </div>
                    <div>
                      RECORD ID: <strong className="text-ink">{submitted.id.slice(0, 8).toUpperCase()}</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full border border-ocean bg-ocean py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-emerald hover:border-emerald transition-colors cursor-pointer"
                  >
                    Submit Another Contribution
                  </button>
                </div>
              ) : (
                <div className="space-y-4 pt-3 border-t border-rule">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald font-semibold">
                    STEP 03 // ENTER PAYMENT REFERENCE
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                      UTR / Transaction / Reference No. *
                    </label>
                    <input
                      type="text"
                      required
                      value={utrNumber}
                      onChange={(e) => setUtrNumber(e.target.value)}
                      placeholder="e.g. 435112345678"
                      className="w-full border border-rule bg-canvas px-3.5 py-2.5 font-mono text-sm uppercase text-ink focus:border-ocean focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                      Date of Payment *
                    </label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-saffron" />
                      <input
                        type="date"
                        required
                        max={getTodayIsoDate()}
                        value={paymentDate}
                        onChange={(e) => setPaymentDate(e.target.value)}
                        className="w-full border border-rule bg-canvas pl-10 pr-3.5 py-2.5 font-mono text-sm text-ink focus:border-ocean focus:outline-none"
                      />
                    </div>
                  </div>

                  {submitError && (
                    <div className="border border-saffron bg-canvas p-3 text-xs text-saffron font-medium flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || anonymousLimitExceeded}
                    className="w-full inline-flex items-center justify-center gap-2 bg-saffron px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-emerald disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>
                      {submitting
                        ? 'Submitting Details...'
                        : mode === 'receipt'
                        ? 'Submit & Request Verified Receipt'
                        : 'Submit Contribution Details'}
                    </span>
                  </button>

                  <p className="font-mono text-[11px] text-ink-muted text-center leading-relaxed">
                    {mode === 'receipt'
                      ? 'After confirming your payment, we will send a receipt to you on your verified email address.'
                      : 'Your UTR and payment date allow our trust accountant to reconcile your UPI payment.'}
                  </p>
                </div>
              )}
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
        </form>
      </section>
    </div>
  );
};
