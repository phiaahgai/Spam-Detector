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

const TIP_ACCENTS = [
  'bg-pink-100 text-pink-600',
  'bg-purple-100 text-purple-600',
  'bg-sky-100 text-sky-600',
  'bg-fuchsia-100 text-fuchsia-600',
];

const HERO_CHARACTER_IMAGE =
  '/src/assets/images/hero_hijabi_cyber_1798210421156.jpg';
const ROBOT_IMAGE = '/src/assets/images/ai_robot_mascot_1798210120514.jpg';

export function DashboardView({
  stats,
  recentScans,
  onNavigate,
  onViewScan,
}: DashboardViewProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [robotImgError, setRobotImgError] = useState(false);

  return (
    <div className="space-y-10">
      {/* Welcome Banner with Illustrated Female Cybersecurity Character */}
      <section className="overflow-hidden rounded-3xl border border-purple-100 bg-gradient-to-br from-pink-100/80 via-purple-50 to-sky-100/75 shadow-[0_14px_40px_-14px_rgba(147,51,234,0.18)]">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:col-span-7 lg:py-14">
            <div className="max-w-xl space-y-5">
              <p className="text-sm font-semibold text-purple-700">
                Your First Line of Defence Against Spam
              </p>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#231942] sm:text-4xl lg:text-5xl">
                Welcome to{' '}
                <span className="bg-gradient-to-r from-pink-600 via-fuchsia-600 to-purple-700 bg-clip-text text-transparent">
                  SpamGuard AI
                </span>
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-[#4C3F6B] sm:text-lg">
                Protect yourself from spam, phishing, and suspicious messages
                with the power of Artificial Intelligence.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('scanner')}
                  className="btn-gradient inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-6 py-2.5 text-sm font-semibold text-white"
                >
                  <ScanSearch className="h-4 w-4" aria-hidden="true" />
                  Scan a Message
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('history')}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-purple-200 bg-white/80 px-5 py-2.5 text-sm font-semibold text-purple-800 transition-colors hover:bg-white"
                >
                  View Scan History
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-100/50 via-purple-100/50 to-sky-100/50 lg:col-span-5">
            {!heroImgError ? (
              <img
                src={HERO_CHARACTER_IMAGE}
                alt="Illustrated young Black African Muslim woman cybersecurity specialist wearing a black and deep-purple hijab and floral purple abaya, holding a translucent pastel violet security shield"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-72 w-full object-cover object-top sm:h-80 lg:h-full"
              />
            ) : (
              <div className="flex h-72 w-full flex-col items-center justify-center p-8 text-center lg:h-full">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-md">
                  <ShieldCheck className="h-9 w-9" aria-hidden="true" />
                </span>
                <p className="mt-4 font-display text-sm font-semibold text-purple-900">
                  Smart AI Message Protection
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Statistics Cards — strictly computed from real scans */}
      <section aria-label="Dashboard statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card-soft rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#5B4E75]">
                Total Messages Scanned
              </p>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                <ScanSearch className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-mono text-3xl font-bold text-[#231942] tabular-nums">
              {stats.totalScanned}
            </p>
            <p className="mt-1.5 text-xs text-[#6B5E86]">
              Saved locally in this browser
            </p>
          </div>

          <div className="card-soft rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#5B4E75]">
                Spam Messages Detected
              </p>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pink-100 text-rose-600">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-mono text-3xl font-bold text-rose-600 tabular-nums">
              {stats.spamDetected}
            </p>
            <p className="mt-1.5 text-xs text-[#6B5E86] tabular-nums">
              {stats.suspiciousCount > 0
                ? `${stats.suspiciousCount} suspicious requiring review`
                : 'Confirmed spam classifications'}
            </p>
          </div>

          <div className="card-soft rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#5B4E75]">
                Legitimate Messages
              </p>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-mono text-3xl font-bold text-emerald-600 tabular-nums">
              {stats.legitimateCount}
            </p>
            <p className="mt-1.5 text-xs text-[#6B5E86]">
              Classified as Not Spam
            </p>
          </div>

          <div className="card-soft rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#5B4E75]">
                Threat Detection Rate
              </p>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-mono text-3xl font-bold text-amber-600 tabular-nums">
              {stats.threatDetectionRate.toFixed(1)}%
            </p>
            <p className="mt-1.5 text-xs text-[#6B5E86]">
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
              className="font-display text-xl font-bold text-[#231942]"
            >
              Recent Scans
            </h2>
            <p className="mt-0.5 text-sm text-[#5B4E75]">
              Your latest analysed messages, ordered newest first.
            </p>
          </div>
          {recentScans.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-purple-700 transition-colors hover:text-pink-600"
            >
              View all history
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="card-soft overflow-hidden rounded-2xl">
          {recentScans.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-12 text-center">
              {!robotImgError ? (
                <img
                  src={ROBOT_IMAGE}
                  alt="Cute white and lavender AI security robot mascot holding a crystal shield"
                  referrerPolicy="no-referrer"
                  onError={() => setRobotImgError(true)}
                  className="animate-gentle-float h-28 w-28 rounded-2xl object-cover shadow-sm"
                />
              ) : (
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                  <ScanSearch className="h-8 w-8" aria-hidden="true" />
                </span>
              )}
              <h3 className="mt-4 font-display text-lg font-bold text-[#231942]">
                No messages scanned yet
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-[#5B4E75]">
                Paste a suspicious SMS, email, or chat message into the scanner
                to get instant AI protection and update your statistics.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('scanner')}
                className="btn-gradient mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-6 py-2.5 text-sm font-semibold text-white"
              >
                Scan Your First Message
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-purple-100 bg-gradient-to-r from-pink-50/70 via-purple-50/70 to-sky-50/70 text-xs font-semibold text-[#5B4E75]">
                    <th className="px-5 py-3.5">Message Preview</th>
                    <th className="px-4 py-3.5">Classification</th>
                    <th className="px-4 py-3.5">Risk Level</th>
                    <th className="px-4 py-3.5">Date &amp; Time</th>
                    <th className="px-5 py-3.5 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100/80">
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
                        className="transition-colors hover:bg-purple-50/40"
                      >
                        <td className="max-w-sm px-5 py-3.5 text-sm text-[#231942]">
                          <span className="block truncate font-medium">
                            {getMessagePreview(record.message, 68)}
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
                          <button
                            type="button"
                            onClick={() => onViewScan(record)}
                            className="cursor-pointer whitespace-nowrap text-xs font-semibold text-purple-700 transition-colors hover:text-pink-600"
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
            className="font-display text-xl font-bold text-[#231942]"
          >
            Cybersecurity Tips
          </h2>
          <p className="mt-0.5 text-sm text-[#5B4E75]">
            Smart, simple habits to keep your accounts, money, and personal
            information safe online.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CYBERSECURITY_TIPS.map((tip, index) => {
            const Icon = TIP_ICON_MAP[tip.icon];
            const accent = TIP_ACCENTS[index % TIP_ACCENTS.length];
            return (
              <article
                key={tip.id}
                className="card-soft flex flex-col rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-sm font-bold leading-snug text-[#231942]">
                  {tip.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5B4E75]">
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
