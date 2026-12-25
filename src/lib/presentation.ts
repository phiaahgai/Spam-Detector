import type { Classification, RiskLevel } from '../types.ts';

export interface ClassificationMeta {
  label: string;
  shortLabel: string;
  textClass: string;
  surfaceClass: string;
  borderClass: string;
  barClass: string;
}

export function getClassificationMeta(
  classification: Classification
): ClassificationMeta {
  switch (classification) {
    case 'SPAM':
      return {
        label: 'SPAM',
        shortLabel: 'Spam',
        textClass: 'text-rose-700',
        surfaceClass: 'bg-gradient-to-br from-pink-50 via-rose-50 to-white',
        borderClass: 'border-rose-200',
        barClass: 'bg-gradient-to-r from-pink-500 to-rose-500',
      };
    case 'SUSPICIOUS':
      return {
        label: 'SUSPICIOUS – Requires further verification',
        shortLabel: 'Suspicious',
        textClass: 'text-amber-700',
        surfaceClass: 'bg-gradient-to-br from-amber-50 via-orange-50/70 to-white',
        borderClass: 'border-amber-200',
        barClass: 'bg-gradient-to-r from-amber-400 to-orange-500',
      };
    case 'NOT SPAM':
    default:
      return {
        label: 'NOT SPAM',
        shortLabel: 'Not Spam',
        textClass: 'text-emerald-700',
        surfaceClass: 'bg-gradient-to-br from-emerald-50 via-teal-50/60 to-white',
        borderClass: 'border-emerald-200',
        barClass: 'bg-gradient-to-r from-emerald-400 to-teal-500',
      };
  }
}

export function getRiskTextClass(risk: RiskLevel): string {
  switch (risk) {
    case 'CRITICAL':
      return 'text-rose-800';
    case 'HIGH':
      return 'text-rose-600';
    case 'MEDIUM':
      return 'text-amber-600';
    case 'LOW':
    default:
      return 'text-emerald-600';
  }
}
