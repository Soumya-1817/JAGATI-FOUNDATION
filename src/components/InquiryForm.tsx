import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Mail } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { EXPO_OUT } from './motionConfig';

interface InquiryFormProps {
  defaultTopic?: string;
  heading?: string;
  subtext?: string;
  bare?: boolean;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  defaultTopic = 'General Inquiry',
  heading = 'Send a Direct Message',
  subtext = 'Write to JAGATI Foundation for CSR partnerships, research collaboration, volunteering, internships, or community enquiries.',
  bare = false,
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(defaultTopic);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `[${topic}] Message from ${firstName} ${lastName}`.trim()
  )}&body=${encodeURIComponent(
    `Name: ${firstName} ${lastName}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
  )}`;

  return (
    <div
      className={
        bare
          ? 'p-6 sm:p-8'
          : 'rounded-xl border border-rule/80 bg-surface p-6 sm:p-8 shadow-xs'
      }
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-saffron font-semibold">
        DIRECT DISPATCH
      </div>
      <h3 className="mt-2 font-display text-2xl font-bold text-ink">{heading}</h3>
      <p className="mt-2 text-[15px] sm:text-base text-ink-muted leading-[1.6]">{subtext}</p>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EXPO_OUT }}
          className="mt-6 rounded-xl border border-emerald bg-canvas p-6 space-y-4"
        >
          <div className="flex items-center gap-3 text-emerald">
            <CheckSquare className="h-5 w-5" />
            <span className="font-display text-base font-bold uppercase tracking-wide">
              Inquiry Prepared for JAGATI Foundation
            </span>
          </div>
          <p className="text-sm text-ink-muted leading-relaxed">
            Thank you, <strong className="text-ink">{firstName}</strong>. Your message regarding{' '}
            <strong className="text-ink">{topic}</strong> is ready. You can open it in your email client or reach us directly via{' '}
            <a href={`mailto:${BRAND.email}`} className="text-emerald underline">
              {BRAND.email}
            </a>{' '}
            or WhatsApp ({BRAND.phone}).
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 bg-obsidian px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-canvas hover:bg-saffron transition-colors"
            >
              <Mail className="h-4 w-4" />
              Open in Email App
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFirstName('');
                setLastName('');
                setEmail('');
                setMessage('');
              }}
              className="border border-rule px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-ink hover:border-obsidian transition-colors"
            >
              Send Another
            </button>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                First Name *
              </label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Your first name"
                className="w-full rounded-lg border border-rule bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-obsidian focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                Last Name
              </label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Your last name"
                className="w-full rounded-lg border border-rule bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-obsidian focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                Your Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@organization.org"
                className="w-full rounded-lg border border-rule bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-obsidian focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                Engagement Track
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-lg border border-rule bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-obsidian focus:outline-none transition-colors"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="CSR & Institutional Partnership">CSR & Institutional Partnership</option>
                <option value="Government / Research Collaboration">Government / Research Collaboration</option>
                <option value="Volunteer Application">Volunteer Application</option>
                <option value="Internship Application">Internship Application</option>
                <option value="Donation & 80G Receipt">Donation & 80G Receipt</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
              Message *
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share how you would like to collaborate with JAGATI Foundation..."
              className="w-full rounded-lg border border-rule bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-obsidian focus:outline-none transition-colors resize-y"
            />
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-lg bg-obsidian px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-canvas hover:bg-saffron transition-colors cursor-pointer"
            >
              Submit Inquiry
            </button>
            <span className="font-mono text-[11px] text-ink-muted">
              Direct: {BRAND.email}
            </span>
          </div>
        </form>
      )}
    </div>
  );
};
