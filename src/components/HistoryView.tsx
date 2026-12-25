import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ScanSearch,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import type { Classification, PageId, ScanRecord } from '../types.ts';
import {
  getClassificationMeta,
  getRiskTextClass,
} from '../lib/presentation.ts';
import { formatScanDate, getMessagePreview } from '../lib/stats.ts';

interface HistoryViewProps {
  records: ScanRecord[];
  onViewScan: (record: ScanRecord) => void;
  onDeleteScan: (id: string) => void;
  onClearAll: () => void;
  onNavigate: (page: PageId) => void;
}

type FilterValue = 'ALL' | Classification;

export function HistoryView({
  records,
  onViewScan,
  onDeleteScan,
  onClearAll,
  onNavigate,
}: HistoryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [classificationFilter, setClassificationFilter] =
    useState<FilterValue>('ALL');
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const filteredRecords = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return records.filter((record) => {
      if (
        classificationFilter !== 'ALL' &&
        record.classification !== classificationFilter
      ) {
        return false;
      }
      if (!query) return true;
      return (
        record.message.toLowerCase().includes(query) ||
        record.category.toLowerCase().includes(query) ||
        record.explanation.toLowerCase().includes(query)
      );
    });
  }, [records, searchQuery, classificationFilter]);

  const handleConfirmClear = () => {
    onClearAll();
    setConfirmClearOpen(false);
    setSearchQuery('');
    setClassificationFilter('ALL');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#231942] sm:text-3xl">
            Scan History
          </h1>
          <p className="max-w-2xl text-sm text-[#5B4E75]">
            Review, search, or remove previously analysed messages. Records are
            stored only in this browser&apos;s local storage.
          </p>
        </div>

        {records.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClearOpen(true)}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 self-start whitespace-nowrap rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 sm:self-auto"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear All History
          </button>
        )}
      </div>

      {/* Search and filter toolbar */}
      {records.length > 0 && (
        <div className="card-soft flex flex-col justify-between gap-4 rounded-2xl p-4 lg:flex-row lg:items-center">
          <div className="relative flex-1 lg:max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400"
              aria-hidden="true"
            />
            <label htmlFor="history-search" className="sr-only">
              Search scan history
            </label>
            <input
              id="history-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search message text, category, or explanation..."
              className="w-full rounded-xl border border-purple-200 bg-[#FDFBFF] py-2 pl-10 pr-9 text-sm text-[#231942] placeholder:text-[#8E7FA8] focus:border-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-purple-400 hover:text-purple-700"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-xl bg-purple-50 p-1"
            role="group"
            aria-label="Filter by classification"
          >
            {(
              [
                { value: 'ALL', label: 'All' },
                { value: 'SPAM', label: 'Spam' },
                { value: 'SUSPICIOUS', label: 'Suspicious' },
                { value: 'NOT SPAM', label: 'Not Spam' },
              ] as const
            ).map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setClassificationFilter(option.value)}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  classificationFilter === option.value
                    ? 'bg-white text-purple-800 shadow-sm'
                    : 'text-[#6B5E86] hover:text-purple-700'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results table */}
      <div className="card-soft overflow-hidden rounded-2xl">
        {records.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 text-purple-600">
              <ScanSearch className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-base font-bold text-[#231942]">
              Your scan history is empty
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-[#5B4E75]">
              Every message you analyse with SpamGuard AI will automatically
              appear here for future review.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('scanner')}
              className="btn-gradient mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-5 py-2 text-sm font-semibold text-white"
            >
              Scan a Message
            </button>
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-[#4C3F6B]">
              No scanned messages match your current search or filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setClassificationFilter('ALL');
              }}
              className="mt-3 cursor-pointer text-sm font-semibold text-purple-700 hover:text-pink-600"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-purple-100 bg-gradient-to-r from-pink-50/70 via-purple-50/70 to-sky-50/70 text-xs font-semibold text-[#5B4E75]">
                    <th className="px-5 py-3.5">Message Preview</th>
                    <th className="px-4 py-3.5">Classification</th>
                    <th className="px-4 py-3.5">Risk Level</th>
                    <th className="px-4 py-3.5">Date Scanned</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100/80">
                  {filteredRecords.map((record) => {
                    const meta = getClassificationMeta(record.classification);
                    const RowIcon =
                      record.classification === 'SPAM'
                        ? ShieldAlert
                        : record.classification === 'SUSPICIOUS'
                          ? AlertTriangle
                          : ShieldCheck;

                    return (
                      <tr
                        key={record.id}
                        className="transition-colors hover:bg-purple-50/40"
                      >
                        <td className="max-w-md px-5 py-3.5 text-sm text-[#231942]">
                          <span className="block truncate font-medium">
                            {getMessagePreview(record.message, 74)}
                          </span>
                          <span className="mt-0.5 block text-xs text-[#6B5E86]">
                            {record.category}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-sm font-semibold">
                          <span
                            className={`inline-flex items-center gap-1.5 ${meta.textClass}`}
                          >
                            <RowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                            {meta.shortLabel}
                          </span>
                        </td>
                        <td
                          className={`whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold ${getRiskTextClass(record.riskLevel)}`}
                        >
                          {record.riskLevel}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-[#6B5E86] tabular-nums">
                          {formatScanDate(record.analyzedAt)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => onViewScan(record)}
                              className="cursor-pointer whitespace-nowrap text-xs font-semibold text-purple-700 transition-colors hover:text-pink-600"
                            >
                              View Details
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteScan(record.id)}
                              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-medium text-[#6B5E86] transition-colors hover:text-rose-600"
                              aria-label="Delete scan record"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="border-t border-purple-100 bg-purple-50/40 px-5 py-3 font-mono text-xs text-[#6B5E86] tabular-nums">
              Showing {filteredRecords.length} of {records.length}{' '}
              {records.length === 1 ? 'record' : 'records'}
            </div>
          </>
        )}
      </div>

      {/* Clear All Confirmation Modal */}
      {confirmClearOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-purple-950/35 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-history-title"
          onClick={() => setConfirmClearOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-purple-100 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="clear-history-title"
              className="font-display text-lg font-bold text-[#231942]"
            >
              Clear all scan history?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5B4E75]">
              This will permanently remove all{' '}
              <span className="font-mono font-bold text-[#231942] tabular-nums">
                {records.length}
              </span>{' '}
              saved scan records from this browser and reset your dashboard
              statistics to zero.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="min-h-[40px] cursor-pointer whitespace-nowrap rounded-xl border border-purple-200 bg-white px-4 py-2 text-sm font-medium text-purple-800 transition-colors hover:bg-purple-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmClear}
                className="min-h-[40px] cursor-pointer whitespace-nowrap rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
              >
                Clear All History
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
