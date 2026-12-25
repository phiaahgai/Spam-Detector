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
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-purple-950/35 p-4 py-10 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scan-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl overflow-hidden rounded-3xl border border-purple-100 bg-[#FCF9FF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-purple-100 bg-white px-6 py-4">
          <h2
            id="scan-detail-title"
            className="font-display text-lg font-bold text-[#231942]"
          >
            Scan Details
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-purple-200 bg-white text-purple-700 transition-colors hover:bg-purple-50"
            aria-label="Close scan details"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <section className="space-y-2">
            <h3 className="font-display text-xs font-semibold text-[#6B5E86]">
              Submitted Message
            </h3>
            <div className="rounded-2xl border border-purple-100 bg-white p-4 text-sm leading-relaxed text-[#231942] whitespace-pre-wrap break-words shadow-sm">
              {record.message}
            </div>
          </section>

          <AnalysisResultPanel result={record} compact />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-purple-100 bg-white px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onDelete(record.id);
              onClose();
            }}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Delete Record
          </button>

          <button
            type="button"
            onClick={onClose}
            className="btn-gradient min-h-[40px] cursor-pointer whitespace-nowrap rounded-xl px-5 py-2 text-sm font-semibold text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
