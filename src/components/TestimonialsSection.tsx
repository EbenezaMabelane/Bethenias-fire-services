import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Reveal } from './Reveal';
import { TESTIMONIALS } from '../data/catalog';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const next = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-brand-orange">
                Client Feedback
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
                Built on trust &amp; clear service
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-200 text-navy-900 transition-colors hover:border-brand-orange hover:bg-brand-orange hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-200 text-navy-900 transition-colors hover:border-brand-orange hover:bg-brand-orange hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Big Spotlight Pop-Up Stage */}
        <div
          key={current.id}
          className="animate-pop-spring mt-10 rounded-3xl bg-navy-950 p-8 text-white shadow-2xl shadow-navy-900/15 sm:p-12"
        >
          <div>
            <div className="flex items-center justify-between">
              <Quote className="h-10 w-10 text-brand-orange" strokeWidth={1.6} />
              <span className="font-mono text-sm font-semibold tabular-nums text-navy-300">
                {current.indexLabel} / 0{TESTIMONIALS.length}
              </span>
            </div>

            <blockquote
              className="mt-6 max-w-4xl font-display font-bold leading-[1.22] tracking-tight text-white"
              style={{ fontSize: 'clamp(1.45rem, 2.8vw, 2.25rem)' }}
            >
              {current.quote}
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
              <div>
                <p className="text-base font-bold text-white">{current.author}</p>
                <p className="mt-0.5 text-xs text-navy-300">
                  {current.role} · {current.sector}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`h-9 rounded-lg px-3.5 font-mono text-xs font-semibold transition-colors ${
                      idx === activeIndex
                        ? 'bg-brand-orange text-white'
                        : 'bg-white/10 text-navy-200 hover:bg-white/20'
                    }`}
                  >
                    {item.indexLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-navy-600">
          Placeholder note: These temporary testimonials illustrate how real customer reviews will appear on the final website. Verified client quotes (along with the names or organisations you would like credited) will be inserted here once provided.
        </p>
      </div>
    </section>
  );
}
