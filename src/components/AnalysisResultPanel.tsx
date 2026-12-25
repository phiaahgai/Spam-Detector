import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import type { ScanResult } from '../types.ts';
import {
  getClassificationMeta,
  getRiskTextClass,
} from '../lib/presentation.ts';
import { formatScanDate } from '../lib/stats.ts';

interface AnalysisResultPanelProps {
  result: ScanResult;
  compact?: boolean;
}

export function AnalysisResultPanel({
  result,
  compact = false,
}: AnalysisResultPanelProps) {
  const [factorsOpen, setFactorsOpen] = useState(!compact);
  const meta = getClassificationMeta(result.classification);
  const riskTextClass = getRiskTextClass(result.riskLevel);

  const ClassificationIcon =
    result.classification === 'SPAM'
      ? ShieldAlert
      : result.classification === 'SUSPICIOUS'
        ? AlertTriangle
        : ShieldCheck;

  const flaggedCount = result.analyzedFactors.filter(
    (factor) => factor.status === 'flagged'
  ).length;

  return (
    <div className="space-y-6">
      {/* Primary Verdict Summary */}
      <div
        className={`rounded-2xl border p-5 shadow-sm sm:p-6 ${meta.borderClass} ${meta.surfaceClass}`}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#6B5E86]">
              Classification
            </p>
            <div className={`flex items-center gap-2.5 ${meta.textClass}`}>
              <ClassificationIcon className="h-6 w-6 shrink-0" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                {meta.label}
              </h3>
            </div>
            <p className="flex flex-wrap items-center gap-2 text-xs text-[#6B5E86]">
              <span className="font-medium">{result.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {formatScanDate(result.analyzedAt)}
              </span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:text-right">
            <div>
              <p className="text-xs font-semibold text-[#6B5E86]">Risk Level</p>
              <p className={`mt-1 font-mono text-lg font-bold ${riskTextClass}`}>
                {result.riskLevel}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#6B5E86]">
                Confidence Score
              </p>
              <p className="mt-1 font-mono text-lg font-bold text-[#231942] tabular-nums">
                {result.confidenceScore}%
              </p>
            </div>
          </div>
        </div>

        {/* Confidence indicator bar + calibration disclaimer */}
        <div className="mt-5 space-y-2.5 border-t border-black/5 pt-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/90 shadow-inner">
            <div
              className={`h-full rounded-full transition-all duration-300 ${meta.barClass}`}
              style={{ width: `${result.confidenceScore}%` }}
              role="progressbar"
              aria-valuenow={result.confidenceScore}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="AI confidence estimate"
            />
          </div>
          <p className="flex items-start gap-1.5 text-xs leading-relaxed text-[#5B4E75]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-500" aria-hidden="true" />
            <span>
              Confidence is an AI-generated estimate, not a verified
              probability. Automated assessments can be wrong—always verify
              important or unexpected messages independently.
            </span>
          </p>
        </div>
      </div>

      {/* Explanation */}
      <section className="space-y-2 border-b border-purple-100 pb-5">
        <h4 className="font-display text-sm font-bold text-[#231942]">
          Explanation
        </h4>
        <p className="text-sm leading-relaxed text-[#4C3F6B]">
          {result.explanation}
        </p>
      </section>

      {/* Warning Signs */}
      <section className="space-y-3 border-b border-purple-100 pb-5">
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-display text-sm font-bold text-[#231942]">
            Detected Warning Signs
          </h4>
          <span className="font-mono text-xs text-[#6B5E86] tabular-nums">
            {result.warningSigns.length}{' '}
            {result.warningSigns.length === 1 ? 'indicator' : 'indicators'}
          </span>
        </div>

        {result.warningSigns.length > 0 ? (
          <ul className="space-y-2.5">
            {result.warningSigns.map((sign, index) => (
              <li
                key={`${index}-${sign.slice(0, 24)}`}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3B2E58]"
              >
                <AlertTriangle
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    result.classification === 'SPAM'
                      ? 'text-rose-500'
                      : 'text-amber-500'
                  }`}
                  aria-hidden="true"
                />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="flex items-start gap-2.5 text-sm font-medium text-emerald-700">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
              aria-hidden="true"
            />
            <span>
              No obvious spam, phishing, or social engineering warning signs
              were detected in this message.
            </span>
          </p>
        )}
      </section>

      {/* Recommended Action & Security Advice */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <section className="card-soft rounded-2xl p-5">
          <h4 className="font-display text-sm font-bold text-purple-900">
            Recommended Action
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#4C3F6B]">
            {result.recommendedAction}
          </p>
        </section>

        <section className="card-soft rounded-2xl p-5">
          <h4 className="font-display text-sm font-bold text-purple-900">
            Security Advice
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#4C3F6B]">
            {result.securityAdvice}
          </p>
        </section>
      </div>

      {/* Expandable 10-Factor Inspection Breakdown */}
      {result.analyzedFactors.length > 0 && (
        <section className="card-soft overflow-hidden rounded-2xl">
          <button
            type="button"
            onClick={() => setFactorsOpen((prev) => !prev)}
            className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-purple-50/60"
            aria-expanded={factorsOpen}
          >
            <div>
              <span className="font-display text-sm font-bold text-[#231942]">
                Evaluation Breakdown
              </span>
              <span className="ml-2 font-mono text-xs text-[#6B5E86] tabular-nums">
                {flaggedCount} flagged · {result.analyzedFactors.length} criteria checked
              </span>
            </div>
            {factorsOpen ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-purple-500" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-purple-500" aria-hidden="true" />
            )}
          </button>

          {factorsOpen && (
            <div className="divide-y divide-purple-100 border-t border-purple-100 bg-white">
              {result.analyzedFactors.map((factor, idx) => {
                const statusLabel =
                  factor.status === 'flagged'
                    ? 'Flagged'
                    : factor.status === 'uncertain'
                      ? 'Uncertain'
                      : 'Clear';
                const statusColor =
                  factor.status === 'flagged'
                    ? 'text-rose-600'
                    : factor.status === 'uncertain'
                      ? 'text-amber-600'
                      : 'text-emerald-600';

                return (
                  <div
                    key={`${idx}-${factor.name}`}
                    className="flex flex-col justify-between gap-1.5 px-5 py-3.5 sm:flex-row sm:items-start sm:gap-6"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#231942]">
                        {factor.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#5B4E75]">
                        {factor.detail}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-xs font-semibold sm:text-right ${statusColor}`}
                    >
                      {statusLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
