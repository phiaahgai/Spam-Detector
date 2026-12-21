import { useEffect } from 'react';
import { Trash2, X } from 'lucide-react';
import type { ScanRecord } from '../types.ts';
import { AnalysisResultPanel } from './AnalysisResultPanel.tsx';

interface ScanDetailModalProps {
  record: ScanRecord | null;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export function ScanDetailModal({
  record,
  onClose,
  onDelete,
}: ScanDetailModalProps) {
  useEffect(() => {
    if (!record) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [record, onClose]);

  if (!record) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-4 py-10 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scan-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-xl border border-[#274066] bg-[#060D1A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#1A2C46] px-6 py-4">
          <h2
            id="scan-detail-title"
            className="font-display text-lg font-semibold text-white"
          >
            Scan Details
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#1A2C46] text-slate-300 transition-colors hover:bg-[#0F1D33] hover:text-white"
            aria-label="Close scan details"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <section className="space-y-2">
            <h3 className="font-display text-xs font-semibold text-slate-400">
              Submitted Message
            </h3>
            <div className="rounded-md border border-[#1A2C46] bg-[#0B1526] p-4 text-sm leading-relaxed text-slate-200 whitespace-pre-wrap break-words">
              {record.message}
            </div>
          </section>

          <AnalysisResultPanel result={record} compact />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1A2C46] px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onDelete(record.id);
              onClose();
            }}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-red-900/60 px-4 py-2 text-xs font-semibold text-red-300 transition-colors hover:bg-red-950/40"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Delete Record
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] cursor-pointer whitespace-nowrap rounded-md bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
