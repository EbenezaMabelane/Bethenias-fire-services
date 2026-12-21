import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Copy, Check, MessageCircle, Send } from 'lucide-react';
import { Reveal } from './Reveal';
import { COMPANY_INFO, IMAGES, type PageView } from '../data/catalog';

interface ContactViewProps {
  onNavigate: (view: PageView) => void;
}

export function ContactView({ onNavigate }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Fire extinguishers');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 1600);
    } catch {
      // Clipboard may be restricted in some browsers
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please tell us what equipment you need.');
      return;
    }
    setError('');
    const subject = encodeURIComponent(`Fire safety enquiry — ${interest}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nInterest: ${interest}\n\nMessage:\n${message}`
    );
    setStatusMessage('Opening your email application with your enquiry ready to send.');
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleWhatsAppSend = () => {
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message before opening WhatsApp.');
      return;
    }
    setError('');
    const text = encodeURIComponent(
      `Hello Bethenia's Projects & Fire Services,\nName: ${name}\nInterest: ${interest}\n\n${message}`
    );
    setStatusMessage('WhatsApp opened in a new tab with your enquiry ready to send.');
    window.open(`${COMPANY_INFO.whatsappBase}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
        <img
          src={IMAGES.heroHydrant}
          alt="Industrial red pillar fire hydrant at twilight"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/50" />
        <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-45" />

        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex items-center gap-2 text-xs text-navy-300">
            <button type="button" onClick={() => onNavigate('home')} className="hover:text-white">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-brand-orange">Contact</span>
          </div>

          <h1
            className="animate-pop-hero mt-5 max-w-3xl font-display font-extrabold leading-[1.03] tracking-tight text-white"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Let’s talk <span className="text-brand-orange">fire safety.</span>
          </h1>
          <p className="animate-pop-hero mt-5 max-w-xl text-base leading-relaxed text-navy-100 sm:text-lg">
            Send your enquiry about extinguishers, hoses, hydrants, or project quotations via email or WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-[1280px] items-start gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <Reveal direction="left" className="space-y-5 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-brand-orange">
                Direct Contact
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-950">
                Ready to help
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-navy-600">
                Click any contact detail to copy it instantly or message us straight on WhatsApp.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4 rounded-2xl border border-navy-200/80 bg-navy-50/70 p-5">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                  <div>
                    <p className="text-xs font-semibold text-navy-500">Phone</p>
                    <a
                      href={COMPANY_INFO.phonePrimaryHref}
                      className="mt-1 block text-base font-bold tabular-nums text-navy-950 hover:text-brand-orange"
                    >
                      {COMPANY_INFO.phonePrimary}
                    </a>
                    <a
                      href={COMPANY_INFO.phoneSecondaryHref}
                      className="mt-0.5 block text-base font-bold tabular-nums text-navy-950 hover:text-brand-orange"
                    >
                      {COMPANY_INFO.phoneSecondary}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('phone', COMPANY_INFO.phonePrimary)}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-navy-200 bg-white text-navy-600 hover:border-brand-orange hover:text-brand-orange"
                >
                  {copiedField === 'phone' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <div className="flex items-start justify-between gap-4 rounded-2xl border border-navy-200/80 bg-navy-50/70 p-5">
                <div className="flex min-w-0 items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-navy-500">Email</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="mt-1 block break-all text-sm font-bold text-navy-950 hover:text-brand-orange"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('email', COMPANY_INFO.email)}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-navy-200 bg-white text-navy-600 hover:border-brand-orange hover:text-brand-orange"
                >
                  {copiedField === 'email' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-navy-200/80 bg-navy-50/70 p-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                <div>
                  <p className="text-xs font-semibold text-navy-500">Address</p>
                  <p className="mt-1 text-sm font-bold text-navy-950">{COMPANY_INFO.address}</p>
                  <p className="mt-0.5 text-xs text-navy-500">{COMPANY_INFO.region}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delayMs={100} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-navy-200/80 bg-navy-50/60 p-7 sm:p-10"
            >
              <h3 className="font-display text-2xl font-extrabold text-navy-950">Send an enquiry</h3>
              <p className="mt-1.5 text-sm text-navy-600">
                Complete the form below and dispatch via email or WhatsApp.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-bold text-navy-700">
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError('');
                    }}
                    placeholder="Your full name"
                    className="mt-1.5 h-11 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-950 outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                  />
                </div>

                <div>
                  <label htmlFor="c-email" className="block text-xs font-bold text-navy-700">
                    Email Address *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    placeholder="you@example.com"
                    className="mt-1.5 h-11 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-950 outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                  />
                </div>

                <div>
                  <label htmlFor="c-phone" className="block text-xs font-bold text-navy-700">
                    Phone Number
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 072 000 0000"
                    className="mt-1.5 h-11 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-950 outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                  />
                </div>

                <div>
                  <label htmlFor="c-interest" className="block text-xs font-bold text-navy-700">
                    Category
                  </label>
                  <select
                    id="c-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-950 outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                  >
                    <option>Fire extinguishers</option>
                    <option>Fire hoses &amp; reels</option>
                    <option>Hydrants &amp; fittings</option>
                    <option>Accessories &amp; signage</option>
                    <option>General enquiry</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="c-message" className="block text-xs font-bold text-navy-700">
                  Message *
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setError('');
                  }}
                  placeholder="Tell us about your premises, quantities, or equipment needs..."
                  className="mt-1.5 w-full rounded-xl border border-navy-200 bg-white px-3.5 py-3 text-sm text-navy-950 outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                />
              </div>

              {error ? (
                <p role="alert" className="mt-3 text-xs font-semibold text-brand-red">
                  {error}
                </p>
              ) : null}

              {statusMessage ? (
                <p className="mt-3 rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-xs text-navy-700">
                  {statusMessage}
                </p>
              ) : null}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-orange px-6 text-sm font-bold text-white shadow-lg shadow-brand-orange/25 transition-colors hover:bg-brand-orange-hover"
                >
                  <Send className="h-4 w-4" />
                  <span>Prepare Email Enquiry</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-navy-950 px-6 text-sm font-bold text-white transition-colors hover:bg-navy-800"
                >
                  <MessageCircle className="h-4 w-4 text-brand-orange" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
