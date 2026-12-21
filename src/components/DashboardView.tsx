import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  FileWarning,
  Flag,
  Gift,
  KeyRound,
  Landmark,
  Link2,
  PhoneCall,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import type { DashboardStats, PageId, ScanRecord } from '../types.ts';
import { CYBERSECURITY_TIPS, type SecurityTip } from '../data/tips.ts';
import {
  getClassificationMeta,
  getRiskTextClass,
} from '../lib/presentation.ts';
import { formatScanDate, getMessagePreview } from '../lib/stats.ts';

interface DashboardViewProps {
  stats: DashboardStats;
  recentScans: ScanRecord[];
  onNavigate: (page: PageId) => void;
  onViewScan: (record: ScanRecord) => void;
}

const TIP_ICON_MAP: Record<SecurityTip['icon'], typeof ShieldCheck> = {
  key: KeyRound,
  link: Link2,
  landmark: Landmark,
  gift: Gift,
  file: FileWarning,
  shield: ShieldCheck,
  flag: Flag,
  phone: PhoneCall,
};

const HERO_IMAGE_PATH =
  '/src/assets/images/cyber_shield_backdrop_1797855047613.jpg';

export function DashboardView({
  stats,
  recentScans,
  onNavigate,
  onViewScan,
}: DashboardViewProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div className="space-y-10">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-xl border border-[#1A2C46] bg-[#0B1526]">
        {!heroImgError ? (
          <img
            src={HERO_IMAGE_PATH}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-85"
          />
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0B1526] via-[#091224] to-[#0E1E38]"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060D1A]/95 via-[#060D1A]/85 to-[#060D1A]/30"
        />

        <div className="relative px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
          <div className="max-w-2xl space-y-5">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Welcome to SpamGuard AI
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Protect yourself from spam, phishing, and suspicious messages with
              the power of Artificial Intelligence.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('scanner')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
              >
                <ScanSearch className="h-4 w-4" aria-hidden="true" />
                Scan a Message
              </button>
              <button
                type="button"
                onClick={() => onNavigate('history')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap px-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                View Scan History
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Cards — strictly computed from real scans */}
      <section aria-label="Dashboard statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-[#1A2C46] bg-[#0B1526] p-5">
            <p className="text-sm font-medium text-slate-400">
              Total Messages Scanned
            </p>
            <p className="mt-3 font-mono text-3xl font-semibold text-white tabular-nums">
              {stats.totalScanned}
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              Saved locally in this browser
            </p>
          </div>

          <div className="rounded-lg border border-[#1A2C46] bg-[#0B1526] p-5">
            <p className="text-sm font-medium text-slate-400">
              Spam Messages Detected
            </p>
            <p className="mt-3 font-mono text-3xl font-semibold text-red-400 tabular-nums">
              {stats.spamDetected}
            </p>
            <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
              {stats.suspiciousCount > 0
                ? `${stats.suspiciousCount} suspicious requiring review`
                : 'Confirmed spam classifications'}
            </p>
          </div>

          <div className="rounded-lg border border-[#1A2C46] bg-[#0B1526] p-5">
            <p className="text-sm font-medium text-slate-400">
              Legitimate Messages
            </p>
            <p className="mt-3 font-mono text-3xl font-semibold text-emerald-400 tabular-nums">
              {stats.legitimateCount}
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              Classified as Not Spam
            </p>
          </div>

          <div className="rounded-lg border border-[#1A2C46] bg-[#0B1526] p-5">
            <p className="text-sm font-medium text-slate-400">
              Threat Detection Rate
            </p>
            <p className="mt-3 font-mono text-3xl font-semibold text-amber-400 tabular-nums">
              {stats.threatDetectionRate.toFixed(1)}%
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              Share flagged spam or suspicious
            </p>
          </div>
        </div>
      </section>

      {/* Recent Scans Table */}
      <section className="space-y-4" aria-labelledby="recent-scans-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="recent-scans-heading"
              className="font-display text-xl font-semibold text-white"
            >
              Recent Scans
            </h2>
            <p className="mt-0.5 text-sm text-slate-400">
              Your latest analysed messages, ordered newest first.
            </p>
          </div>
          {recentScans.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
            >
              View all history
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="overflow-hidden rounded-lg border border-[#1A2C46] bg-[#0B1526]">
          {recentScans.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <ScanSearch
                className="mx-auto h-9 w-9 text-slate-500"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-display text-base font-semibold text-white">
                No messages scanned yet
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-400">
                Paste a suspicious SMS, email, or chat message into the scanner
                to see real-time AI classification and update your statistics.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('scanner')}
                className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
              >
                Scan Your First Message
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#1A2C46] bg-[#0F1D33]/70 text-xs font-medium text-slate-400">
                    <th className="px-5 py-3.5">Message Preview</th>
                    <th className="px-4 py-3.5">Classification</th>
                    <th className="px-4 py-3.5">Risk Level</th>
                    <th className="px-4 py-3.5">Date &amp; Time</th>
                    <th className="px-5 py-3.5 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A2C46]">
                  {recentScans.slice(0, 5).map((record) => {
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
                        className="transition-colors hover:bg-[#0F1D33]/50"
                      >
                        <td className="max-w-sm px-5 py-3.5 text-sm text-slate-200">
                          <span className="block truncate">
                            {getMessagePreview(record.message, 68)}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-sm font-medium">
                          <span
                            className={`inline-flex items-center gap-1.5 ${meta.textClass}`}
                          >
                            <RowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                            {meta.shortLabel}
                          </span>
                        </td>
                        <td
                          className={`whitespace-nowrap px-4 py-3.5 font-mono text-xs font-medium ${getRiskTextClass(record.riskLevel)}`}
                        >
                          {record.riskLevel}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-400 tabular-nums">
                          {formatScanDate(record.analyzedAt)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => onViewScan(record)}
                            className="cursor-pointer whitespace-nowrap text-xs font-semibold text-sky-400 transition-colors hover:text-sky-300"
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Cybersecurity Tips */}
      <section className="space-y-5" aria-labelledby="security-tips-heading">
        <div>
          <h2
            id="security-tips-heading"
            className="font-display text-xl font-semibold text-white"
          >
            Cybersecurity Tips
          </h2>
          <p className="mt-0.5 text-sm text-slate-400">
            Essential habits to help protect your accounts, money, and personal
            information online.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CYBERSECURITY_TIPS.map((tip) => {
            const Icon = TIP_ICON_MAP[tip.icon];
            return (
              <article
                key={tip.id}
                className="flex flex-col rounded-lg border border-[#1A2C46] bg-[#0B1526] p-5"
              >
                <Icon
                  className="h-5 w-5 text-sky-400"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-sm font-semibold leading-snug text-white">
                  {tip.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {tip.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
