import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Reveal } from './Reveal';
import { ClientLogosSection } from './ClientLogos';
import { IMAGES, SERVICES, type PageView, type ProductCategory } from '../data/catalog';

interface ServicesViewProps {
  onNavigate: (view: PageView) => void;
  onExploreCategory: (category: ProductCategory) => void;
}

export function ServicesView({ onNavigate, onExploreCategory }: ServicesViewProps) {
  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
        <img
          src={IMAGES.heroHoseReel}
          alt="Commercial fire hose reel"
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
            <span className="text-brand-orange">Services</span>
          </div>

          <h1
            className="animate-pop-hero mt-5 max-w-3xl font-display font-extrabold leading-[1.03] tracking-tight text-white"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Fire protection <span className="text-brand-orange">solutions.</span>
          </h1>
          <p className="animate-pop-hero mt-5 max-w-xl text-base leading-relaxed text-navy-100 sm:text-lg">
            Four focused supply and readiness support areas tailored for campuses, businesses, and industrial sites.
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1280px] space-y-8 px-6 lg:px-10">
          {SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <Reveal key={service.number} delayMs={idx * 60}>
                <article className="group grid items-stretch overflow-hidden rounded-3xl border border-navy-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/50 hover:shadow-2xl hover:shadow-navy-900/8 lg:grid-cols-12">
                  <div className={`relative min-h-[280px] overflow-hidden bg-navy-950 lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                    <img
                      src={service.image}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: service.imagePosition ?? 'center' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                    <span className="absolute bottom-5 left-6 font-display text-5xl font-extrabold tabular-nums text-white/95">
                      {service.number}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                    <div>
                      <p className="font-mono text-xs font-semibold text-brand-orange">
                        {service.number} · {service.categoryLabel}
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-navy-600 sm:text-base">
                        {service.summary}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-navy-100 pt-5">
                        {service.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2.5 text-sm text-navy-700">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-col gap-4 border-t border-navy-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-navy-500">
                        <strong className="text-navy-900">Ideal for:</strong> {service.idealFor}
                      </p>

                      <button
                        type="button"
                        onClick={() => onExploreCategory(service.targetCategory)}
                        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-navy-950 px-5 text-xs font-bold text-white transition-colors hover:bg-brand-orange"
                      >
                        <span>View Related Equipment</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <ClientLogosSection />

      <section className="bg-brand-orange py-16 text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center lg:px-10">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-navy-950/75">
              Need Guidance?
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Not sure what equipment your site requires?
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex h-13 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-navy-950 px-7 text-sm font-bold text-white transition-transform hover:-translate-y-1 hover:bg-navy-800"
          >
            <span>Make an Enquiry</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
