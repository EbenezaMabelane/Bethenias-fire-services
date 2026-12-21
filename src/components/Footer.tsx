import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { BrandShieldIcon } from './BrandMark';
import { COMPANY_INFO, IMAGES, type PageView } from '../data/catalog';

interface FooterProps {
  onNavigate: (view: PageView) => void;
}

const FOOTER_LINKS: { id: PageView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <>
      <footer className="border-t-4 border-brand-orange bg-navy-950 text-white">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="flex items-center gap-3 text-left"
              >
                <BrandShieldIcon className="h-10 w-10 shrink-0" />
                <div>
                  <span className="block font-display text-2xl font-extrabold tracking-tight text-white">
                    {COMPANY_INFO.shortName}
                  </span>
                  <span className="block font-mono text-[11px] tracking-wider text-brand-orange">
                    PROJECTS &amp; FIRE SERVICES CC
                  </span>
                </div>
              </button>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-300">
                Preparedness is a responsibility we take seriously. Fire extinguishers, hoses, reels, and hydrants supplied with responsive, straightforward service.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="font-mono text-xs font-semibold tracking-wider text-brand-orange">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="text-sm text-navy-200 transition-colors hover:text-white"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="font-mono text-xs font-semibold tracking-wider text-brand-orange">
                Contact
              </p>
              <ul className="mt-4 space-y-3 text-sm text-navy-200">
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                  <div className="flex flex-col gap-0.5 tabular-nums">
                    <a href={COMPANY_INFO.phonePrimaryHref} className="hover:text-white">
                      {COMPANY_INFO.phonePrimary}
                    </a>
                    <a href={COMPANY_INFO.phoneSecondaryHref} className="hover:text-white">
                      {COMPANY_INFO.phoneSecondary}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                  <a href={`mailto:${COMPANY_INFO.email}`} className="break-all hover:text-white">
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                  <span>{COMPANY_INFO.address}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
            <p className="text-xs text-navy-400">
              © 2026 {COMPANY_INFO.legalName}. All rights reserved.
            </p>

            <a
              href={COMPANY_INFO.axionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-start gap-1.5 text-[10px] tracking-widest text-navy-300 transition-opacity hover:opacity-80 sm:items-center"
              aria-label="Website designed and developed by Axion"
            >
              <span>WEBSITE DESIGNED &amp; DEVELOPED BY</span>
              <img
                src={IMAGES.axionLogo}
                alt="Axion logo"
                referrerPolicy="no-referrer"
                className="h-7 w-auto object-contain"
              />
            </a>
          </div>
        </div>
      </footer>

      <a
        href={COMPANY_INFO.whatsappBase}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Bethenia's on WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex h-11 items-center gap-2 rounded-full bg-[#1CA858] px-4 text-sm font-semibold text-white shadow-lg shadow-navy-950/30 transition-transform duration-150 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange sm:bottom-6 sm:right-6"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
