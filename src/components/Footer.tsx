import { ShieldCheck } from 'lucide-react';
import type { PageId } from '../types.ts';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-purple-100 bg-white/75 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 via-purple-500 to-sky-400 text-white">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="bg-gradient-to-r from-purple-800 to-pink-600 bg-clip-text font-display text-base font-bold tracking-tight text-transparent">
                SpamGuard AI
              </span>
            </div>
            <p className="text-sm font-medium text-[#4C3F6B]">
              Your First Line of Defence Against Spam.
            </p>
            <p className="text-xs leading-relaxed text-[#6B5E86]">
              Educational cybersecurity tool. Results are AI-generated and may
              not always be accurate. Always verify suspicious messages
              independently before acting.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#5B4E75]">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="cursor-pointer whitespace-nowrap transition-colors hover:text-purple-700"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => onNavigate('scanner')}
              className="cursor-pointer whitespace-nowrap transition-colors hover:text-purple-700"
            >
              Message Scanner
            </button>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="cursor-pointer whitespace-nowrap transition-colors hover:text-purple-700"
            >
              Scan History
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="cursor-pointer whitespace-nowrap transition-colors hover:text-purple-700"
            >
              About
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-purple-100/80 pt-6 text-xs text-[#6B5E86]">
          © {new Date().getFullYear()} SpamGuard AI. Built for cybersecurity
          education and online scam awareness.
        </div>
      </div>
    </footer>
  );
}
