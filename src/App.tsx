import { useEffect, useState, useCallback } from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, Phone } from 'lucide-react';
import { Header } from './components/Header';
import { HeroShowcase } from './components/HeroShowcase';
import { MarqueeBand } from './components/MarqueeBand';
import { Reveal } from './components/Reveal';
import { ClientLogosSection } from './components/ClientLogos';
import { InteractiveProductCard } from './components/InteractiveProductCard';
import { FireClassGuide } from './components/FireClassGuide';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ProductQuickView } from './components/ProductQuickView';
import { QuoteDrawer, type QuoteItem } from './components/QuoteDrawer';
import { AboutView } from './components/AboutView';
import { ServicesView } from './components/ServicesView';
import { ProductsView } from './components/ProductsView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import {
  COMPANY_INFO,
  PRODUCTS,
  type PageView,
  type ProductCategory,
  type ProductItem,
} from './data/catalog';

const QUOTE_STORAGE_KEY = 'bethenia_quote_items_v2';

function loadInitialQuoteItems(): QuoteItem[] {
  try {
    const raw = window.localStorage.getItem(QUOTE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>(loadInitialQuoteItems);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(quoteItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [quoteItems]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const handleNavigate = useCallback((view: PageView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExploreCategory = useCallback((category: ProductCategory) => {
    setSelectedCategory(category);
    setCurrentView('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleQuickViewById = useCallback((productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (found) setQuickViewProduct(found);
  }, []);

  const handleAddToQuote = useCallback(
    (product: ProductItem, variantLabel: string, variantCode: string, quantity = 1) => {
      const key = `${product.id}::${variantCode}`;
      setQuoteItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: Math.min(99, item.quantity + quantity) } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            productName: product.name,
            variantLabel,
            variantCode,
            quantity,
          },
        ];
      });
      showToast(`Added ${product.name} (${variantLabel})`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setQuoteItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setQuoteItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearQuote = useCallback(() => setQuoteItems([]), []);

  const totalQuoteCount = quoteItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-white text-navy-950">
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        quoteCount={totalQuoteCount}
        onOpenQuote={() => setIsQuoteOpen(true)}
      />

      <main className="flex-1">
        {currentView === 'home' ? (
          <>
            {/* 1. Full-Bleed Hero with Floating Spotlight Card (no slideshow) */}
            <HeroShowcase
              onNavigate={handleNavigate}
              onQuickViewProduct={handleQuickViewById}
            />

            {/* 2. Electric Orange Kinetic Marquee Band */}
            <MarqueeBand />

            {/* 3. Asymmetric Bento Product Showcase with Spring Pop-Up Reveals */}
            <section className="bg-arch-grid-light bg-white py-24">
              <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
                <Reveal>
                  <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="font-mono text-xs font-semibold tracking-wider text-brand-orange">
                        Interactive Equipment Catalog
                      </p>
                      <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-5xl">
                        Hover, inspect &amp; build your quote
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {totalQuoteCount > 0 ? (
                        <button
                          type="button"
                          onClick={() => setIsQuoteOpen(true)}
                          className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-navy-200 bg-white px-4 text-xs font-bold text-navy-950 transition-colors hover:border-brand-orange hover:text-brand-orange"
                        >
                          <ClipboardList className="h-4 w-4" />
                          <span className="tabular-nums">Quote List ({totalQuoteCount})</span>
                        </button>
                      ) : null}

                      <button
                        type="button"
                        onClick={() => handleExploreCategory('all')}
                        className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-navy-950 px-5 text-xs font-bold text-white transition-colors hover:bg-brand-orange"
                      >
                        <span>View All 8 Items</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </Reveal>

                {/* Bento Grid: Featured wide hero product card + crisp 3-col catalog */}
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <Reveal delayMs={40} className="md:col-span-2">
                    <InteractiveProductCard
                      product={PRODUCTS[0]}
                      featured
                      onQuickView={setQuickViewProduct}
                      onAddToQuote={(p, vL, vC) => handleAddToQuote(p, vL, vC, 1)}
                    />
                  </Reveal>

                  <Reveal delayMs={110}>
                    <InteractiveProductCard
                      product={PRODUCTS[1]}
                      onQuickView={setQuickViewProduct}
                      onAddToQuote={(p, vL, vC) => handleAddToQuote(p, vL, vC, 1)}
                    />
                  </Reveal>

                  <Reveal delayMs={80}>
                    <InteractiveProductCard
                      product={PRODUCTS[2]}
                      onQuickView={setQuickViewProduct}
                      onAddToQuote={(p, vL, vC) => handleAddToQuote(p, vL, vC, 1)}
                    />
                  </Reveal>

                  <Reveal delayMs={150}>
                    <InteractiveProductCard
                      product={PRODUCTS[4]}
                      onQuickView={setQuickViewProduct}
                      onAddToQuote={(p, vL, vC) => handleAddToQuote(p, vL, vC, 1)}
                    />
                  </Reveal>

                  <Reveal delayMs={220}>
                    <InteractiveProductCard
                      product={PRODUCTS[5]}
                      onQuickView={setQuickViewProduct}
                      onAddToQuote={(p, vL, vC) => handleAddToQuote(p, vL, vC, 1)}
                    />
                  </Reveal>
                </div>

                <p className="mt-8 text-xs leading-relaxed text-navy-600">
                  Placeholder note: Sample fire protection images are shown here for preview. Photos of your actual stock and completed installations can be inserted once provided.
                </p>
              </div>
            </section>

            {/* 4. Bold Full-Bleed Electric Orange Impact Band */}
            <section className="relative overflow-hidden bg-brand-orange py-20 text-white">
              <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
                <Reveal>
                  <div className="grid items-end gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <p className="font-mono text-xs font-semibold tracking-wider text-navy-950/80">
                        {COMPANY_INFO.legalName}
                      </p>
                      <h2
                        className="mt-3 font-display font-extrabold leading-[0.98] tracking-[-0.03em] text-white"
                        style={{ fontSize: 'clamp(2.4rem, 5vw, 4.4rem)' }}
                      >
                        Prepare. Protect. Prevent.
                      </h2>
                      <p className="mt-4 max-w-xl text-base leading-relaxed text-white/95">
                        Whether you manage a university campus, office complex, retail floor, or industrial site, get straightforward fire protection support without delays.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
                      {[
                        { num: '04', label: 'Solution Lines' },
                        { num: '08', label: 'Catalog Products' },
                        { num: '05', label: 'Fire Risk Classes' },
                        { num: '02', label: 'Direct Phone Lines' },
                      ].map((stat, idx) => (
                        <Reveal key={stat.label} delayMs={idx * 70}>
                          <div className="rounded-2xl bg-navy-950/15 p-4 backdrop-blur-sm">
                            <p className="font-display text-3xl font-extrabold tabular-nums text-white">
                              {stat.num}
                            </p>
                            <p className="mt-0.5 text-xs font-semibold text-navy-950/85">
                              {stat.label}
                            </p>
                          </div>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>

            {/* 5. Interactive Fire Risk Class Matcher */}
            <FireClassGuide onQuickView={setQuickViewProduct} />

            {/* 6. Client Logos Wall (TUT, NewBridge Graduate Institute, and reserved slots) */}
            <ClientLogosSection />

            {/* 7. Pop-Up Testimonials Spotlight Stage with (placeholder) */}
            <TestimonialsSection />

            {/* 8. Final High-Contrast Call To Action */}
            <section className="border-t border-navy-100 bg-navy-50 py-18">
              <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center lg:px-10">
                <Reveal>
                  <p className="font-mono text-xs font-semibold tracking-wider text-brand-orange">
                    Ready To Start?
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
                    Get an itemised quote for your site
                  </h2>
                </Reveal>

                <Reveal delayMs={100} className="flex flex-wrap items-center gap-3">
                  <a
                    href={COMPANY_INFO.phonePrimaryHref}
                    className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-navy-200 bg-white px-5 text-sm font-bold tabular-nums text-navy-950 transition-colors hover:border-navy-950"
                  >
                    <Phone className="h-4 w-4 text-brand-orange" />
                    <span>{COMPANY_INFO.phonePrimary}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleNavigate('contact')}
                    className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-brand-orange px-6 text-sm font-bold text-white shadow-lg shadow-brand-orange/25 transition-all hover:-translate-y-0.5 hover:bg-brand-orange-hover"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </Reveal>
              </div>
            </section>
          </>
        ) : null}

        {currentView === 'about' ? <AboutView onNavigate={handleNavigate} /> : null}
        {currentView === 'services' ? (
          <ServicesView onNavigate={handleNavigate} onExploreCategory={handleExploreCategory} />
        ) : null}
        {currentView === 'products' ? (
          <ProductsView
            initialCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onNavigate={handleNavigate}
            onQuickView={setQuickViewProduct}
            onAddToQuote={(p, vL, vC) => handleAddToQuote(p, vL, vC, 1)}
          />
        ) : null}
        {currentView === 'contact' ? <ContactView onNavigate={handleNavigate} /> : null}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToQuote={handleAddToQuote}
      />

      <QuoteDrawer
        isOpen={isQuoteOpen}
        items={quoteItems}
        onClose={() => setIsQuoteOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearAll={handleClearQuote}
        onBrowseProducts={() => handleExploreCategory('all')}
      />

      {/* Pop-up Toast Feedback */}
      {toastMsg ? (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop-spring fixed bottom-20 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2.5 rounded-xl border border-brand-orange/40 bg-navy-950 px-4 py-3 text-xs font-semibold text-white shadow-2xl sm:bottom-6"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-orange" />
          <span className="whitespace-nowrap">{toastMsg}</span>
          <button
            type="button"
            onClick={() => {
              setToastMsg(null);
              setIsQuoteOpen(true);
            }}
            className="ml-1 shrink-0 font-bold text-brand-orange hover:underline"
          >
            Open Quote
          </button>
        </div>
      ) : null}
    </div>
  );
}
