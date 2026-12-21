import { useState } from 'react';
import { ArrowRight, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Reveal } from './Reveal';
import { FIRE_CLASSES, PRODUCTS, type ProductItem } from '../data/catalog';

interface FireClassGuideProps {
  onQuickView: (product: ProductItem) => void;
}

export function FireClassGuide({ onQuickView }: FireClassGuideProps) {
  const [selectedId, setSelectedId] = useState(FIRE_CLASSES[0].id);

  const activeClass = FIRE_CLASSES.find((fc) => fc.id === selectedId) ?? FIRE_CLASSES[0];
  const recommendedProduct =
    PRODUCTS.find((p) => p.id === activeClass.recommendedProductId) ?? PRODUCTS[0];

  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-white">
      <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-brand-orange">
                Interactive Risk Matcher
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Pick the fire class. <span className="text-brand-orange">Get the match.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-navy-200">
              Tap any fire risk class below to pop up the recommended extinguishing medium and inspect matching equipment immediately.
            </p>
          </div>
        </Reveal>

        {/* Big Bold Interactive Selector Tiles */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {FIRE_CLASSES.map((fc, idx) => {
            const active = fc.id === selectedId;
            return (
              <Reveal key={fc.id} delayMs={idx * 55}>
                <button
                  type="button"
                  onClick={() => setSelectedId(fc.id)}
                  className={`flex h-full w-full flex-col items-start rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                    active
                      ? 'border-brand-orange bg-brand-orange text-white shadow-xl shadow-brand-orange/25'
                      : 'border-white/15 bg-white/5 text-navy-100 hover:border-white/35 hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono text-xs opacity-80">Class</span>
                  <span className="mt-1 font-display text-4xl font-extrabold leading-none tabular-nums">
                    {fc.code}
                  </span>
                  <span className="mt-2.5 text-xs font-semibold leading-snug">{fc.label}</span>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Pop-up Result Stage with Live Photo Preview */}
        <div
          key={activeClass.id}
          className="animate-pop-spring mt-8 grid items-stretch gap-6 overflow-hidden rounded-3xl border border-white/15 bg-navy-900/90 p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-brand-orange">
                <span className="font-mono">Class {activeClass.code}</span>
                <span aria-hidden="true">·</span>
                <span>{activeClass.label}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                {activeClass.recommendedMedium}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-navy-100 sm:text-base">
                <strong className="text-white">Common hazards:</strong> {activeClass.riskExamples}
              </p>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-navy-950/70 p-4 text-xs leading-relaxed text-navy-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
              <span>{activeClass.warning}</span>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-white text-navy-950 shadow-2xl lg:col-span-6 lg:grid lg:grid-cols-12">
            <div className="relative aspect-[4/3] w-full bg-navy-950 lg:col-span-6 lg:aspect-auto">
              <img
                src={recommendedProduct.image}
                alt={recommendedProduct.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
                style={{ objectPosition: recommendedProduct.imagePosition ?? 'center' }}
              />
            </div>

            <div className="flex flex-col justify-between p-6 lg:col-span-6">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-orange">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Top Match</span>
                </div>
                <h4 className="mt-2 font-display text-xl font-bold leading-snug text-navy-950">
                  {recommendedProduct.name}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-navy-600">
                  {recommendedProduct.shortDescription}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onQuickView(recommendedProduct)}
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-navy-950 px-4 text-xs font-bold text-white transition-colors hover:bg-brand-orange"
              >
                <span>Quick View</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
