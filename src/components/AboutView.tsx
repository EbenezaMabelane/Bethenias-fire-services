import { ArrowRight, CheckCircle2, ShieldCheck, UserRound, Building2 } from 'lucide-react';
import { Reveal } from './Reveal';
import { ClientLogosSection } from './ClientLogos';
import { COMPANY_INFO, IMAGES, type PageView } from '../data/catalog';

interface AboutViewProps {
  onNavigate: (view: PageView) => void;
}

const COMMITMENTS = [
  'Practical guidance matched to real building layouts and fire risks.',
  'Dependable extinguishers, swinging hose reels, hydrants, and brass fittings.',
  'Fast itemised quotations sent via email, phone, or WhatsApp.',
  'Registered Close Corporation based in Mabopane, serving Pretoria and Gauteng.',
];

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="animate-fade-in">
      {/* Bold Full-Bleed Page Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
        <img
          src={IMAGES.heroExtinguishers}
          alt="Fire extinguishers displayed inside a modern campus atrium"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/50" />
        <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-45" />

        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex items-center gap-2 text-xs text-navy-300">
            <button type="button" onClick={() => onNavigate('home')} className="hover:text-white">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-brand-orange">About</span>
          </div>

          <h1
            className="animate-pop-hero mt-5 max-w-3xl font-display font-extrabold leading-[1.03] tracking-tight text-white"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Safety is a serious <span className="text-brand-orange">commitment.</span>
          </h1>
          <p className="animate-pop-hero mt-5 max-w-xl text-base leading-relaxed text-navy-100 sm:text-lg">
            Supporting safer campuses, commercial buildings, and communities with essential fire protection equipment and direct, reliable service.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-[1280px] items-stretch gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <Reveal direction="left" className="lg:col-span-6">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-3xl bg-navy-950 shadow-xl shadow-navy-900/10">
              <img
                src={IMAGES.heroHoseReel}
                alt="Wall-mounted swinging fire hose reel"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-3 text-white">
                <div className="rounded-xl border border-white/15 bg-navy-950/70 p-3.5 backdrop-blur-md">
                  <p className="font-display text-2xl font-extrabold tabular-nums text-brand-orange">04</p>
                  <p className="text-[11px] text-navy-200">Categories</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-navy-950/70 p-3.5 backdrop-blur-md">
                  <p className="font-display text-2xl font-extrabold text-white">CC</p>
                  <p className="text-[11px] text-navy-200">Registered</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-navy-950/70 p-3.5 backdrop-blur-md">
                  <p className="font-display text-2xl font-extrabold tabular-nums text-white">08</p>
                  <p className="text-[11px] text-navy-200">Core items</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delayMs={100} className="flex flex-col justify-center lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-wider text-brand-orange">
              Who We Are
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
              Preparedness built on practical support
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-600">
              {COMPANY_INFO.legalName} focuses on fire protection products and equipment that keep buildings, workplaces, and institutions ready to respond.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-navy-600 sm:text-base">
              Our range spans portable extinguishers, swinging hose reels, layflat canvas hoses, pillar hydrants, brass landing valves, fire blankets, and protective cabinets.
            </p>

            <ul className="mt-7 space-y-3 border-t border-navy-100 pt-6">
              {COMMITMENTS.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-navy-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand-orange px-6 text-sm font-bold text-white transition-colors hover:bg-brand-orange-hover"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Browse Equipment</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-navy-200 px-6 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-950 hover:bg-navy-950 hover:text-white"
              >
                <span>Speak to Us</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <ClientLogosSection />

      {/* Director Placeholder Section */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-5">
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-navy-300 bg-navy-50 p-8 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-navy-950 text-white shadow-xl">
                <UserRound className="h-12 w-12 text-brand-orange" strokeWidth={1.6} />
              </div>
              <p className="mt-6 font-display text-xl font-bold text-navy-950">
                Company Owner Portrait
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-navy-600">
                Placeholder note: Image of the company owner will be inserted here once provided.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-wider text-brand-orange">
              Leadership
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-5xl">
              Meet the owner
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-navy-600">
              Leading {COMPANY_INFO.legalName} with a hands-on focus on dependable equipment supply, clear communication, and long-term client trust.
            </p>

            <div className="mt-6 rounded-2xl border border-navy-200 bg-navy-50/70 p-6 text-sm text-navy-700">
              Placeholder note: The owner’s confirmed name, official title, and short introduction will be inserted here once shared.
            </div>

            <div className="mt-8 flex items-center gap-2 text-xs text-navy-500">
              <Building2 className="h-4 w-4 text-brand-orange" />
              <span>Head office: {COMPANY_INFO.address}</span>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
