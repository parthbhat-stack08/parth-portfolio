import { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Copy,
  Check,
  Send,
  FileText,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { SocialIcon } from './SocialIcons';

const SAY_HI_KEYS = [
  { ch: 'S', bg: '#6fe3c1', sh: '#2d997b' },
  { ch: 'a', bg: '#a990ff', sh: '#5e46b8' },
  { ch: 'y', bg: '#ffcf3d', sh: '#b88c00' },
  { ch: 'h', bg: '#ff8cc6', sh: '#b8407d', gap: true },
  { ch: 'i', bg: '#fbf7ef', sh: '#beb6a5' },
  { ch: '.', bg: '#ff5a36', sh: '#a62a0f' },
];

const HELLO_KEYS = [
  { ch: 'H', bg: '#ffcf3d', rot: '-rotate-3' },
  { ch: 'E', bg: '#ff5a36', rot: 'rotate-2' },
  { ch: 'L', bg: '#6fe3c1', rot: '-rotate-2' },
  { ch: 'L', bg: '#fbf7ef', rot: 'rotate-3' },
  { ch: 'O', bg: '#ff8cc6', rot: '-rotate-2' },
  { ch: '!', bg: '#a990ff', rot: 'rotate-2' },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const COOLDOWN_MS = 30000;

function isRealConfigValue(val) {
  if (!val || typeof val !== 'string') return false;
  const v = val.trim();
  if (!v) return false;
  if (v.startsWith('your_') || v.includes('here')) return false;
  return true;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState(''); // spam protection trap

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');
  const [lastSentAt, setLastSentAt] = useState(0);

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const emailJsConfigured =
    isRealConfigValue(serviceId) &&
    isRealConfigValue(templateId) &&
    isRealConfigValue(publicKey);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      setStatus('error');
      setFeedback(`Could not copy automatically. Email: ${PROFILE.email}`);
    }
  };

  const validate = () => {
    const next = {};
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(cleanEmail)) {
      next.email = 'Please enter a valid email address.';
    }
    if (cleanMsg.length < 10) {
      next.message = 'Please write at least 10 characters.';
    } else if (cleanMsg.length > 2000) {
      next.message = 'Message must be 2,000 characters or fewer.';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Duplicate-submit guard while sending
    if (status === 'sending') return;

    // Silent honeypot trap for automated spam bots
    if (honeypot.trim() !== '') {
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setFeedback('Please fix the highlighted fields before sending.');
      return;
    }

    // Light client-side spam cooldown
    const elapsed = Date.now() - lastSentAt;
    if (lastSentAt > 0 && elapsed < COOLDOWN_MS) {
      const waitSec = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
      setStatus('error');
      setFeedback(`Please wait ${waitSec}s before sending another message.`);
      return;
    }

    // Never pretend email delivery succeeded without real EmailJS credentials
    if (!emailJsConfigured) {
      setStatus('error');
      setFeedback(
        'Email delivery is not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env (see EMAIL_SETUP.md).'
      );
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      await emailjs.send(
        serviceId.trim(),
        templateId.trim(),
        {
          from_name: name.trim(),
          from_email: email.trim(),
          subject: `Portfolio message from ${name.trim()}`,
          message: message.trim(),
        },
        { publicKey: publicKey.trim() }
      );

      // Clear form ONLY after confirmed delivery
      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
      setLastSentAt(Date.now());
      setStatus('success');
      setFeedback('Message delivered! Thanks for reaching out — Parth will reply soon.');
    } catch (err) {
      setStatus('error');
      const detail = err?.text || err?.message;
      setFeedback(
        detail
          ? `Could not send message (${detail}). Please try again or email directly.`
          : 'Could not send message right now. Please try again or reach out via email/LinkedIn.'
      );
    }
  };

  return (
    <section id="contact" className="relative bg-obsidian overflow-hidden">
      {/* Scalloped transition edge */}
      <div aria-hidden="true" className="scallop-top-cobalt" />

      <div className="bg-cobalt halftone-cobalt text-white pt-20 pb-14 sm:pt-28 sm:pb-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Headline, Keycaps, Social Links & Resume */}
          <div className="lg:col-span-5">
            <p className="term-prompt text-sun mb-4">~/contact</p>

            <h2 className="font-display font-black text-[clamp(2.6rem,5.2vw,4.3rem)] leading-[0.98] text-cream">
              Got something to build?
            </h2>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-6" aria-label="Say hi.">
              {SAY_HI_KEYS.map((k) => (
                <span
                  key={k.ch + k.bg}
                  className={`keycap inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 font-display font-black text-2xl text-ink ${
                    k.gap ? 'ml-2 sm:ml-3' : ''
                  }`}
                  style={{ backgroundColor: k.bg, '--ksh': k.sh }}
                >
                  {k.ch}
                </span>
              ))}
            </div>

            <p className="mt-6 font-body text-[16px] leading-relaxed text-white/90 max-w-md">
              I&apos;m open to full-stack developer roles, internships, and interesting freelance
              web builds. Drop a message on the postcard — or connect directly below.
            </p>

            {/* Exact Social Links + Resume Button */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn text-ink font-display font-extrabold text-xs sm:text-sm px-3.5 py-2 inline-flex items-center gap-1.5"
                  style={{ backgroundColor: link.bg, '--sh': link.sh }}
                >
                  <SocialIcon id={link.id} className="w-4 h-4" />
                  <span>{link.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-75" />
                </a>
              ))}

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn bg-cream text-ink font-display font-extrabold text-xs sm:text-sm px-3.5 py-2 inline-flex items-center gap-1.5"
              >
                <FileText className="w-4 h-4 text-hot" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Right Par Avion Airmail Postcard + Real EmailJS Form */}
          <div className="lg:col-span-7">
            <div className="airmail-border p-3 sm:p-3.5 rounded-2xl border-2 border-ink shadow-[0_12px_0_#0f0e13] sm:rotate-[0.7deg] max-w-2xl lg:ml-auto">
              <div className="bg-card text-ink rounded-xl p-5 sm:p-7 relative">
                {/* Stamp + Postmark */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <p className="font-display font-extrabold text-sm tracking-widest text-cobalt uppercase">
                      Par Avion
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-ink/55 uppercase">
                      By Air Mail · Direct Message
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="hidden sm:flex w-13 h-13 px-2.5 py-2 rounded-full border-2 border-cobalt/65 flex-col items-center justify-center -rotate-12 font-mono text-[8.5px] font-bold text-cobalt leading-tight">
                      <span>PARTH</span>
                      <span>INDIA</span>
                      <span>2026</span>
                    </div>

                    <div className="w-11 h-12 rounded-lg bg-hot border-2 border-ink shadow-[0_3px_0_#0f0e13] flex items-center justify-center">
                      <span className="w-7 h-7 rounded bg-cream border border-ink font-display font-black text-sm flex items-center justify-center text-ink">
                        {PROFILE.initials}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Direct Email Row */}
                <div className="border-l-2 border-dashed border-ink/25 pl-4 mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink/50">
                      To · {PROFILE.name} ({PROFILE.role})
                    </p>
                    <p className="font-mono text-sm font-bold text-ink break-all">
                      {PROFILE.email}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="tactile-btn bg-hot text-ink font-mono text-[11px] font-bold px-3 py-1.5 inline-flex items-center gap-1"
                      style={{ '--sh': '#9e2810' }}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Mailto
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="tactile-btn bg-cream text-ink font-mono text-[11px] font-bold px-3 py-1.5 inline-flex items-center gap-1"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Real EmailJS Contact Form */}
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="pt-4 border-t-2 border-dashed border-ink/20 space-y-3.5"
                >
                  {/* Honeypot field — hidden from humans, traps automated bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-company">Company</label>
                    <input
                      id="contact-company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink/70 mb-1"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Your name"
                        className={`w-full px-3.5 py-2 rounded-lg bg-white border-2 font-body text-sm text-ink placeholder:text-ink/45 outline-none focus:border-cobalt ${
                          errors.name ? 'border-red-600' : 'border-ink'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 font-mono text-[10.5px] text-red-700 font-semibold">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink/70 mb-1"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        className={`w-full px-3.5 py-2 rounded-lg bg-white border-2 font-body text-sm text-ink placeholder:text-ink/45 outline-none focus:border-cobalt ${
                          errors.email ? 'border-red-600' : 'border-ink'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 font-mono text-[10.5px] text-red-700 font-semibold">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label
                        htmlFor="contact-message"
                        className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink/70"
                      >
                        Message *
                      </label>
                      <span className="font-mono text-[10px] text-ink/45">
                        {message.length}/2000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      maxLength={2000}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder="Hi Parth, I'd love to talk about a role or web project..."
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-white border-2 font-body text-sm text-ink placeholder:text-ink/45 resize-y outline-none focus:border-cobalt ${
                        errors.message ? 'border-red-600' : 'border-ink'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 font-mono text-[10.5px] text-red-700 font-semibold">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="tactile-btn bg-cobalt disabled:opacity-65 disabled:cursor-not-allowed text-white font-display font-extrabold text-sm px-5 py-2.5 inline-flex items-center gap-2"
                      style={{ '--sh': '#1a298a' }}
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </button>

                    <span className="font-mono text-[10px] text-ink/55">
                      {emailJsConfigured
                        ? '● EmailJS connected'
                        : '○ EmailJS env setup needed'}
                    </span>
                  </div>

                  {/* Honest Feedback Banner */}
                  {status === 'success' && feedback && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-emerald-50 border-2 border-emerald-700 text-emerald-950 font-body text-xs sm:text-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                      <span>{feedback}</span>
                    </div>
                  )}

                  {status === 'error' && feedback && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-amber-50 border-2 border-amber-700 text-amber-950 font-body text-xs sm:text-sm"
                    >
                      <AlertCircle className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
                      <span>{feedback}</span>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Playful Keycap Row */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 px-4">
          {HELLO_KEYS.map((k, idx) => (
            <span
              key={k.ch + idx}
              className={`keycap inline-flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 font-display font-black text-xl sm:text-2xl text-ink ${k.rot}`}
              style={{ backgroundColor: k.bg, '--ksh': '#1d2761' }}
            >
              {k.ch}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
