import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Reveal } from './Reveal';
import { InteractiveProductCard } from './InteractiveProductCard';
import { FireClassGuide } from './FireClassGuide';
import {
  CATEGORY_OPTIONS,
  IMAGES,
  PRODUCTS,
  type PageView,
  type ProductCategory,
  type ProductItem,
} from '../data/catalog';

interface ProductsViewProps {
  initialCategory: ProductCategory;
  onCategoryChange: (cat: ProductCategory) => void;
  onNavigate: (view: PageView) => void;
  onQuickView: (product: ProductItem) => void;
  onAddToQuote: (product: ProductItem, variantLabel: string, variantCode: string) => void;
}

export function ProductsView({
  initialCategory,
  onCategoryChange,
  onNavigate,
  onQuickView,
  onAddToQuote,
}: ProductsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat = initialCategory === 'all' || product.category === initialCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.code.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query) ||
        product.fireClasses.some((fc) => fc.toLowerCase().includes(query))
      );
    });
  }, [initialCategory, searchTerm]);

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
        <img
          src={IMAGES.prodValvesHose}
          alt="Fire hydrant valves, couplings, and woven layflat hose"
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
            <span className="text-brand-orange">Products</span>
          </div>

          <h1
            className="animate-pop-hero mt-5 max-w-3xl font-display font-extrabold leading-[1.03] tracking-tight text-white"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Essential equipment. <span className="text-brand-orange">Safer spaces.</span>
          </h1>
          <p className="animate-pop-hero mt-5 max-w-xl text-base leading-relaxed text-navy-100 sm:text-lg">
            Filter by category, search by code or fire class, click any card for Quick View specifications, or add items straight to your quote list.
          </p>
        </div>
      </section>

      <section className="bg-navy-50/70 py-16">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex flex-col gap-4 rounded-2xl border border-navy-200/80 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter equipment">
              {CATEGORY_OPTIONS.map((opt) => {
                const active = initialCategory === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onCategoryChange(opt.id)}
                    className={`h-10 shrink-0 whitespace-nowrap rounded-xl px-4 text-xs font-bold transition-colors ${
                      active
                        ? 'bg-brand-orange text-white shadow-sm'
                        : 'bg-navy-50 text-navy-700 hover:bg-navy-100 hover:text-navy-950'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search equipment or class..."
                aria-label="Search products"
                className="h-10 w-full rounded-xl border border-navy-200 bg-navy-50/60 pl-10 pr-3 text-xs text-navy-950 outline-none transition-colors focus:border-brand-orange focus:bg-white focus:ring-2 focus:ring-brand-orange/20"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-navy-500">
            <span className="flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>
                Showing <strong className="tabular-nums text-navy-950">{filteredProducts.length}</strong>{' '}
                {filteredProducts.length === 1 ? 'item' : 'items'}
              </span>
            </span>
            {initialCategory !== 'all' || searchTerm ? (
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('all');
                  setSearchTerm('');
                }}
                className="font-bold text-brand-orange hover:underline"
              >
                Reset filters
              </button>
            ) : null}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product, idx) => (
                <Reveal key={product.id} delayMs={(idx % 3) * 70}>
                  <InteractiveProductCard
                    product={product}
                    onQuickView={onQuickView}
                    onAddToQuote={onAddToQuote}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-navy-200 bg-white p-14 text-center">
              <p className="font-display text-xl font-bold text-navy-950">No matching equipment found</p>
              <p className="mt-2 text-sm text-navy-500">
                Try clearing your search or selecting another category tab.
              </p>
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('all');
                  setSearchTerm('');
                }}
                className="mt-5 inline-flex h-11 items-center rounded-xl bg-brand-orange px-6 text-xs font-bold text-white hover:bg-brand-orange-hover"
              >
                Show All Equipment
              </button>
            </div>
          )}
        </div>
      </section>

      <FireClassGuide onQuickView={onQuickView} />
    </div>
  );
}
