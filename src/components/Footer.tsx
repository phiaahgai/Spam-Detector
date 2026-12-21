import { ShieldCheck } from 'lucide-react';
import type { PageId } from '../types.ts';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[#1A2C46] bg-[#060D1A]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md space-y-2">
            <div className="flex items-center gap-2 text-slate-100">
              <ShieldCheck className="h-5 w-5 text-sky-400" aria-hidden="true" />
              <span className="font-display text-base font-bold tracking-tight">
                SpamGuard AI
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Your First Line of Defence Against Spam.
            </p>
            <p className="text-xs leading-relaxed text-slate-500">
              Educational cybersecurity tool. Results are AI-generated and may
              not always be accurate. Always verify suspicious messages
              independently before acting.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="cursor-pointer whitespace-nowrap transition-colors hover:text-white"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => onNavigate('scanner')}
              className="cursor-pointer whitespace-nowrap transition-colors hover:text-white"
            >
              Message Scanner
            </button>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="cursor-pointer whitespace-nowrap transition-colors hover:text-white"
            >
              Scan History
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="cursor-pointer whitespace-nowrap transition-colors hover:text-white"
            >
              About
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-[#1A2C46]/70 pt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} SpamGuard AI. Built for cybersecurity
          education and online scam awareness.
        </div>
      </div>
    </footer>
  );
}
