import { useState } from 'react';
import { Eye, Plus, Check, ArrowUpRight } from 'lucide-react';
import type { ProductItem } from '../data/catalog';

interface InteractiveProductCardProps {
  product: ProductItem;
  onQuickView: (product: ProductItem) => void;
  onAddToQuote: (product: ProductItem, variantLabel: string, variantCode: string) => void;
  featured?: boolean;
}

export function InteractiveProductCard({
  product,
  onQuickView,
  onAddToQuote,
  featured = false,
}: InteractiveProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = () => {
    const first = product.variants[0];
    onAddToQuote(product, first.label, first.code);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-navy-200/80 bg-white transition-all duration-300 ease-out hover:-translate-y-2 hover:border-brand-orange/60 hover:shadow-2xl hover:shadow-navy-900/12 ${
        featured ? 'md:col-span-2 lg:flex-row' : ''
      }`}
    >
      {/* Photo Container with dramatic hover zoom + pop-up action dock */}
      <div
        className={`relative overflow-hidden bg-navy-950 ${
          featured ? 'aspect-[16/10] w-full lg:aspect-auto lg:w-[56%]' : 'aspect-[4/3] w-full'
        }`}
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          style={{ objectPosition: product.imagePosition ?? 'center' }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

        {/* Pop-up interactive quick-action dock */}
        <div className="absolute inset-x-4 bottom-4 flex items-center gap-2 transition-all duration-300 ease-out md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 text-xs font-bold text-navy-950 shadow-lg transition-colors hover:bg-brand-orange hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Quick View</span>
          </button>

          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Add ${product.name} to quote list`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-orange text-white shadow-lg transition-colors hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {justAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Editorial Metadata Panel */}
      <div className={`flex flex-1 flex-col justify-between ${featured ? 'p-7 sm:p-8' : 'p-5'}`}>
        <div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="truncate font-semibold text-brand-orange">{product.categoryLabel}</span>
            <span className="shrink-0 font-mono tabular-nums text-navy-400">{product.code}</span>
          </div>

          <button
            type="button"
            onClick={() => onQuickView(product)}
            className={`mt-2 flex items-start justify-between gap-2 text-left font-display font-bold leading-tight text-navy-950 transition-colors group-hover:text-brand-orange focus-visible:outline-none ${
              featured ? 'text-2xl sm:text-3xl' : 'text-xl'
            }`}
          >
            <span>{product.name}</span>
            <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-navy-300 transition-transform duration-200 group-hover:rotate-12 group-hover:text-brand-orange" />
          </button>

          <p className={`mt-2.5 leading-relaxed text-navy-600 ${featured ? 'text-sm sm:text-base' : 'line-clamp-2 text-sm'}`}>
            {product.shortDescription}
          </p>

          <p className="mt-4 text-xs text-navy-500">
            <span className="font-semibold text-navy-800">{product.variants.length} options</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{product.fireClasses.slice(0, 3).join(', ')}</span>
          </p>
        </div>

        <div className="mt-5 flex items-center gap-2.5 border-t border-navy-100 pt-4">
          <button
            type="button"
            onClick={handleQuickAdd}
            className={`inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-4 text-xs font-bold transition-all duration-200 ${
              justAdded
                ? 'bg-brand-orange text-white'
                : 'bg-navy-950 text-white hover:bg-brand-orange'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Added to Quote</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>Add to Quote</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-navy-200 px-4 text-xs font-semibold text-navy-800 transition-colors hover:border-navy-950 hover:bg-navy-950 hover:text-white"
          >
            Inspect
          </button>
        </div>
      </div>
    </article>
  );
}
