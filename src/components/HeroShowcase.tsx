import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_SLIDES, PRODUCTS, type PageView } from '../data/catalog';

interface HeroShowcaseProps {
  onNavigate: (view: PageView) => void;
  onQuickViewProduct: (productId: string) => void;
}

export function HeroShowcase({ onNavigate, onQuickViewProduct }: HeroShowcaseProps) {
  const hero = HERO_SLIDES[0];
  const spotlightProduct =
    PRODUCTS.find((p) => p.id === hero.spotlightProductId) ?? PRODUCTS[0];

  return (
    <section
      className="relative min-h-[600px] overflow-hidden bg-navy-950 text-white lg:min-h-[660px]"
      aria-label="Featured fire protection overview"
    >
      {/* Static full-bleed background photograph (no slideshow / no Ken Burns) */}
      <div className="absolute inset-0">
        <img
          src={hero.image}
          alt={`${hero.headlineLine1} ${hero.headlineLine2}`}
          referrerPolicy="no-referrer"
          loading="eager"
          className="h-full w-full object-cover"
          style={{ objectPosition: hero.imagePosition }}
        />

        {/* High-contrast directional navy gradient scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/94 via-navy-950/72 to-navy-950/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/88 via-transparent to-navy-950/40" />
        <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-45" />
      </div>

      {/* Foreground Content */}
      <div className="relative mx-auto flex min-h-[600px] max-w-[1280px] flex-col justify-center px-6 py-20 lg:min-h-[660px] lg:px-10">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          {/* Left Headline Stack */}
          <div className="lg:col-span-8">
            <div
              className="animate-pop-hero flex items-center gap-3 text-xs font-semibold tracking-wider text-brand-orange"
              style={{ animationDelay: '0ms' }}
            >
              <span className="h-0.5 w-10 bg-brand-orange" aria-hidden="true" />
              <span>{hero.kicker}</span>
            </div>

            <h1
              className="animate-pop-hero mt-5 font-display font-extrabold leading-[0.98] tracking-[-0.03em] text-white"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 5.2rem)',
                animationDelay: '70ms',
              }}
            >
              <span className="block">{hero.headlineLine1}</span>
              <span className="block text-brand-orange">{hero.headlineLine2}</span>
            </h1>

            <p
              className="animate-pop-hero mt-6 max-w-xl text-base leading-relaxed text-navy-100 sm:text-lg"
              style={{ animationDelay: '140ms' }}
            >
              {hero.description}
            </p>

            <div
              className="animate-pop-hero mt-9 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '210ms' }}
            >
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="group inline-flex h-13 shrink-0 items-center gap-3 whitespace-nowrap rounded-xl bg-brand-orange px-7 text-sm font-bold text-white shadow-xl shadow-brand-orange/30 transition-all duration-200 hover:-translate-y-1 hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex h-13 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-white/60 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{hero.secondaryCtaLabel}</span>
              </button>
            </div>
          </div>

          {/* Floating Spotlight Product Card */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
            <button
              type="button"
              onClick={() => onQuickViewProduct(spotlightProduct.id)}
              className="animate-pop-spring group w-full max-w-[320px] overflow-hidden rounded-2xl border border-white/20 bg-navy-900/80 text-left shadow-2xl backdrop-blur-xl transition-transform duration-300 hover:-translate-y-2 hover:border-brand-orange/70"
            >
              <div className="relative h-44 w-full overflow-hidden bg-navy-950">
                <img
                  src={spotlightProduct.image}
                  alt={spotlightProduct.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  style={{ objectPosition: spotlightProduct.imagePosition ?? 'center' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 font-mono text-[11px] font-medium text-brand-orange">
                  {hero.spotlightTag}
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-navy-300">{spotlightProduct.code}</p>
                    <p className="mt-1 truncate font-display text-lg font-bold text-white">
                      {spotlightProduct.name}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-orange text-white transition-transform duration-200 group-hover:rotate-12">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-2.5 text-xs text-navy-300">
                  {spotlightProduct.variants.length} configurations · Click for Quick View
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
