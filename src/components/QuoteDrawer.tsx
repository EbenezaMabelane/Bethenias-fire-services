import { useState, useEffect } from 'react';
import { X, Plus, Minus, Trash2, Mail, MessageCircle, ClipboardList } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';

export interface QuoteItem {
  key: string;
  productId: string;
  productName: string;
  variantLabel: string;
  variantCode: string;
  quantity: number;
}

interface QuoteDrawerProps {
  isOpen: boolean;
  items: QuoteItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearAll: () => void;
  onBrowseProducts: () => void;
}

export function QuoteDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearAll,
  onBrowseProducts,
}: QuoteDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedChannel, setSubmittedChannel] = useState<'email' | 'whatsapp' | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);

  const buildSummaryText = () => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.productName} (${item.variantLabel} · ${item.variantCode}) × ${item.quantity}`
    );
    return [
      `Hello ${COMPANY_INFO.legalName},`,
      '',
      'I would like to request a quotation for the following equipment:',
      ...lines,
      '',
      `Name: ${name || 'Not provided'}`,
      `Organisation: ${organisation || 'Not provided'}`,
      `Email: ${email || 'Not provided'}`,
    ].join('\n');
  };

  const validateBasic = () => {
    if (!name.trim()) {
      setErrorMsg('Please enter your name before sending the quote request.');
      return false;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleSendEmail = () => {
    if (!validateBasic()) return;
    if (!email.trim()) {
      setErrorMsg('Please provide your email address so our team can reply.');
      return;
    }
    const subject = encodeURIComponent(`Quote request — ${totalUnits} fire safety item(s)`);
    const body = encodeURIComponent(buildSummaryText());
    setSubmittedChannel('email');
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSendWhatsApp = () => {
    if (!validateBasic()) return;
    const text = encodeURIComponent(buildSummaryText());
    setSubmittedChannel('whatsapp');
    window.open(`${COMPANY_INFO.whatsappBase}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close quote list"
        className="animate-fade-in fixed inset-0 bg-navy-950/65 backdrop-blur-sm"
      />

      <aside className="animate-drawer-in relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-navy-100 px-6 py-5">
          <div>
            <h2 id="quote-drawer-title" className="font-display text-xl font-bold text-navy-900">
              Quote Request List
            </h2>
            <p className="mt-0.5 text-xs text-navy-500">
              <span className="tabular-nums">{totalUnits}</span>{' '}
              {totalUnits === 1 ? 'unit' : 'units'} across{' '}
              <span className="tabular-nums">{items.length}</span>{' '}
              {items.length === 1 ? 'line item' : 'line items'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-200 text-navy-700 transition-colors hover:bg-navy-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Item list */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy-50 text-navy-400">
                <ClipboardList className="h-7 w-7" />
              </div>
              <p className="mt-4 font-display text-lg font-semibold text-navy-900">
                Your quote list is empty
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-navy-500">
                Add extinguishers, hoses, or hydrants from the catalog to build an itemised quotation request.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseProducts();
                }}
                className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-brand-orange px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
              >
                Browse Equipment
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-navy-700">Selected Equipment</span>
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-xs font-medium text-navy-500 underline-offset-2 hover:text-brand-red hover:underline"
                >
                  Clear all
                </button>
              </div>

              <ul className="divide-y divide-navy-100 rounded-xl border border-navy-200/80">
                {items.map((item) => (
                  <li key={item.key} className="flex flex-col gap-3 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-navy-900">
                          {item.productName}
                        </p>
                        <p className="mt-0.5 text-xs text-navy-500">
                          {item.variantLabel} · <span className="font-mono">{item.variantCode}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.productName}`}
                        className="shrink-0 rounded-md p-1.5 text-navy-400 transition-colors hover:bg-navy-50 hover:text-brand-red"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-navy-500">Quantity</span>
                      <div className="inline-flex h-8 items-center rounded-md border border-navy-200 bg-navy-50">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label="Decrease item quantity"
                          className="flex h-full w-8 items-center justify-center text-navy-700 hover:text-navy-950"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums text-navy-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label="Increase item quantity"
                          className="flex h-full w-8 items-center justify-center text-navy-700 hover:text-navy-950"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Contact details */}
              <div className="space-y-3 border-t border-navy-100 pt-5">
                <p className="text-xs font-semibold text-navy-900">Your Details</p>

                <div>
                  <label htmlFor="quote-name" className="block text-xs font-medium text-navy-600">
                    Full Name *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="e.g. Thabo Mokoena"
                    className="mt-1 h-10 w-full rounded-lg border border-navy-200 bg-white px-3 text-sm text-navy-900 outline-none transition-colors focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                  />
                </div>

                <div>
                  <label htmlFor="quote-org" className="block text-xs font-medium text-navy-600">
                    Organisation / Campus (optional)
                  </label>
                  <input
                    id="quote-org"
                    type="text"
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    placeholder="Company or institution name"
                    className="mt-1 h-10 w-full rounded-lg border border-navy-200 bg-white px-3 text-sm text-navy-900 outline-none transition-colors focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                  />
                </div>

                <div>
                  <label htmlFor="quote-email" className="block text-xs font-medium text-navy-600">
                    Email Address (required for email dispatch)
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="you@organisation.co.za"
                    className="mt-1 h-10 w-full rounded-lg border border-navy-200 bg-white px-3 text-sm text-navy-900 outline-none transition-colors focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                  />
                </div>

                {errorMsg ? (
                  <p role="alert" className="text-xs font-medium text-brand-red">
                    {errorMsg}
                  </p>
                ) : null}

                {submittedChannel ? (
                  <p className="rounded-lg bg-navy-50 px-3 py-2 text-xs text-navy-700">
                    {submittedChannel === 'email'
                      ? 'Your email app has been prepared with the itemised quote list.'
                      : 'WhatsApp has opened in a new tab with your quote list ready to send.'}
                  </p>
                ) : null}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-2.5 border-t border-navy-100 bg-navy-50/70 p-5 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleSendEmail}
              className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-navy-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              <Mail className="h-4 w-4" />
              <span>Send by Email</span>
            </button>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand-orange px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send on WhatsApp</span>
            </button>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
