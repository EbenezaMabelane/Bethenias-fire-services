import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandShieldIcon } from './BrandMark';
import { COMPANY_INFO, type PageView } from '../data/catalog';

interface HeaderProps {
  currentView: PageView;
  onNavigate: (view: PageView) => void;
  quoteCount: number;
  onOpenQuote: () => void;
}

const NAV_ITEMS: { id: PageView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ currentView, onNavigate, quoteCount, onOpenQuote }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: PageView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-navy-100 bg-white/95 backdrop-blur-md">
      {/* Strict 3-zone Top Bar Contract */}
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left font-display text-xl font-bold tracking-tight text-navy-900 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
        >
          <BrandShieldIcon className="h-7 w-7 shrink-0" />
          <span>{COMPANY_INFO.shortName}</span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative shrink-0 whitespace-nowrap py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 ${
                  active ? 'text-navy-900' : 'text-navy-500 hover:text-navy-900'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-brand-orange transition-transform duration-200 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={quoteCount > 0 ? onOpenQuote : () => handleNav('contact')}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 md:inline-flex md:items-center md:gap-2"
          >
            {quoteCount > 0 ? (
              <span className="tabular-nums">Quote List ({quoteCount})</span>
            ) : (
              <span>Get a Quote</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-navy-200 text-navy-900 transition-colors hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen ? (
        <div className="border-t border-navy-100 bg-white px-6 py-4 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex h-11 items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    active ? 'bg-navy-50 text-brand-orange' : 'text-navy-700 hover:bg-navy-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" /> : null}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                if (quoteCount > 0) {
                  onOpenQuote();
                } else {
                  onNavigate('contact');
                }
              }}
              className="mt-3 flex h-11 w-full items-center justify-center rounded-lg bg-brand-orange text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
            >
              {quoteCount > 0 ? `Open Quote List (${quoteCount})` : 'Get a Quote'}
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
