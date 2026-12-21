import { useEffect, useState } from 'react';
import { X, Plus, Minus, Check, MessageCircle, ShieldCheck, ZoomIn } from 'lucide-react';
import { COMPANY_INFO, type ProductItem } from '../data/catalog';

interface ProductQuickViewProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToQuote: (
    product: ProductItem,
    variantLabel: string,
    variantCode: string,
    quantity: number
  ) => void;
}

type DetailTab = 'specs' | 'applications' | 'classes';

export function ProductQuickView({ product, onClose, onAddToQuote }: ProductQuickViewProps) {
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailTab>('specs');
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
      setAddedFeedback(false);
      setActiveTab('specs');
      setZoomed(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const handleAdd = () => {
    onAddToQuote(product, selectedVariant.label, selectedVariant.code, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const whatsappText = encodeURIComponent(
    `Hello Bethenia's Projects & Fire Services, I would like a quote for: ${product.name} (${selectedVariant.label}, Code: ${selectedVariant.code}) × ${quantity}.`
  );

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close quick view"
        className="animate-fade-in fixed inset-0 bg-navy-950/75 backdrop-blur-sm"
      />

      <div className="animate-modal-pop relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl md:grid-cols-12 md:overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy-200 bg-white/95 text-navy-900 shadow-md transition-colors hover:bg-brand-orange hover:text-white hover:border-brand-orange"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Zoomable Image Panel */}
        <div className="relative flex flex-col bg-navy-950 md:col-span-5">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
            className="group relative aspect-[4/3] w-full overflow-hidden text-left md:aspect-auto md:flex-1"
          >
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
                zoomed ? 'scale-125' : 'scale-100 group-hover:scale-105'
              }`}
              style={{ objectPosition: product.imagePosition ?? 'center' }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-navy-950/20" />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-lg bg-navy-950/65 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm">
              <ZoomIn className="h-3.5 w-3.5 text-brand-orange" />
              <span>{zoomed ? 'Reset zoom' : 'Tap to zoom'}</span>
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="font-mono text-xs tabular-nums text-brand-orange">{selectedVariant.code}</p>
              <p className="mt-1 text-xs text-navy-200">{product.categoryLabel}</p>
            </div>
          </button>
        </div>

        {/* Right Interactive Inspector */}
        <div className="flex flex-col p-6 sm:p-8 md:col-span-7 md:max-h-[90vh] md:overflow-y-auto">
          <div className="pr-10">
            <p className="text-xs font-semibold text-brand-orange">{product.availability}</p>
            <h2
              id="quick-view-title"
              className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl"
            >
              {product.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-navy-600">
              {product.fullDescription}
            </p>
          </div>

          {/* Size / Config Selector */}
          <div className="mt-6">
            <p className="text-xs font-bold text-navy-900">Choose Configuration</p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {product.variants.map((variant) => {
                const active = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`rounded-xl border px-4 py-3 text-left transition-all duration-150 ${
                      active
                        ? 'border-brand-orange bg-brand-orange-soft text-navy-950 shadow-sm'
                        : 'border-navy-200 bg-white text-navy-700 hover:border-navy-400'
                    }`}
                  >
                    <span className="block text-sm font-bold text-navy-950">{variant.label}</span>
                    <span className="mt-0.5 block text-xs text-navy-500">{variant.specNote}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tabbed Info Switcher */}
          <div className="mt-6 border-t border-navy-100 pt-5">
            <div className="inline-flex rounded-xl bg-navy-50 p-1">
              {(
                [
                  { id: 'specs', label: 'Specs' },
                  { id: 'applications', label: 'Uses' },
                  { id: 'classes', label: 'Fire Classes' },
                ] as { id: DetailTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === tab.id
                      ? 'bg-navy-950 text-white shadow-sm'
                      : 'text-navy-600 hover:text-navy-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-4 min-h-[108px]">
              {activeTab === 'specs' ? (
                <dl className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="border-b border-navy-100 pb-2">
                      <dt className="text-[11px] text-navy-500">{spec.label}</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-navy-950">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {activeTab === 'applications' ? (
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-center gap-2 text-sm text-navy-700">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-brand-orange" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {activeTab === 'classes' ? (
                <div className="space-y-2">
                  <p className="text-xs text-navy-500">Recommended for risk profiles:</p>
                  <p className="font-display text-lg font-bold text-navy-950">
                    {product.fireClasses.join(' · ')}
                  </p>
                  <p className="text-xs leading-relaxed text-navy-600">
                    Always confirm specific site placement and extinguisher rating requirements with our team before installation.
                  </p>
                </div>
              ) : null}
            </div>
          </div>

          {/* Quantity + Actions */}
          <div className="mt-6 flex flex-col gap-3 border-t border-navy-100 pt-5 sm:flex-row sm:items-center">
            <div className="inline-flex h-12 items-center rounded-xl border border-navy-200 bg-navy-50">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-full w-10 items-center justify-center text-navy-700 hover:text-navy-950"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-9 text-center font-mono text-sm font-bold tabular-nums text-navy-950">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                aria-label="Increase quantity"
                className="flex h-full w-10 items-center justify-center text-navy-700 hover:text-navy-950"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-orange px-5 text-sm font-bold text-white shadow-lg shadow-brand-orange/25 transition-colors hover:bg-brand-orange-hover"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Added to Quote</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  <span>Add to Quote List</span>
                </>
              )}
            </button>

            <a
              href={`${COMPANY_INFO.whatsappBase}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-navy-950 px-5 text-sm font-bold text-white transition-colors hover:bg-navy-800"
            >
              <MessageCircle className="h-4 w-4 text-brand-orange" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
