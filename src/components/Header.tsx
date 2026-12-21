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
    <header className="sticky top-0 z-40 h-16 border-b border-[#1A2C46] bg-[#060D1A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap text-left text-slate-100 transition-colors hover:text-white"
          aria-label="SpamGuard AI home"
        >
          <ShieldCheck className="h-6 w-6 shrink-0 text-sky-400" strokeWidth={2} />
          <span className="font-display text-lg font-bold tracking-tight">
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
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-sky-400"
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
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500 md:inline-flex"
          >
            Scan a Message
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-[#1A2C46] text-slate-200 transition-colors hover:bg-[#0F1D33] md:hidden"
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
          className="border-b border-[#1A2C46] bg-[#0B1526] px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] w-full cursor-pointer items-center rounded-md px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#14243D] text-white'
                      : 'text-slate-300 hover:bg-[#0F1D33] hover:text-white'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="mt-3 border-t border-[#1A2C46] pt-3">
            <button
              type="button"
              onClick={() => handleSelect('scanner')}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-md bg-blue-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Scan a Message
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
