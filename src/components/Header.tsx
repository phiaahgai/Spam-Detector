import { useState } from 'react';
import { Menu, ShieldCheck, X } from 'lucide-react';
import type { PageId } from '../types.ts';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'scanner', label: 'Message Scanner' },
  { id: 'history', label: 'Scan History' },
  { id: 'about', label: 'About' },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-purple-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap text-left transition-opacity hover:opacity-90"
          aria-label="SpamGuard AI home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 via-purple-500 to-sky-400 text-white shadow-sm">
            <ShieldCheck className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="bg-gradient-to-r from-purple-800 via-fuchsia-600 to-pink-600 bg-clip-text font-display text-lg font-bold tracking-tight text-transparent">
            SpamGuard AI
          </span>
        </button>

        {/* Zone 2: Primary navigation links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-purple-800'
                    : 'text-[#5B4E75] hover:text-purple-700'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[21px] h-[2.5px] rounded-full bg-gradient-to-r from-pink-500 to-purple-600"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleSelect('scanner')}
            className="btn-gradient hidden shrink-0 cursor-pointer whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold text-white md:inline-flex"
          >
            Scan a Message
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-purple-200 bg-white text-purple-800 transition-colors hover:bg-purple-50 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-b border-purple-100 bg-white/95 px-4 pb-5 pt-3 shadow-lg backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] w-full cursor-pointer items-center rounded-xl px-3.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-pink-50 to-purple-50 text-purple-800'
                      : 'text-[#5B4E75] hover:bg-purple-50/70 hover:text-purple-800'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="mt-3 border-t border-purple-100 pt-3">
            <button
              type="button"
              onClick={() => handleSelect('scanner')}
              className="btn-gradient flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-xl px-4 text-sm font-semibold text-white"
            >
              Scan a Message
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
