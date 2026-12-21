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
        textClass: 'text-red-400',
        surfaceClass: 'bg-red-950/35',
        borderClass: 'border-red-900/60',
        barClass: 'bg-red-500',
      };
    case 'SUSPICIOUS':
      return {
        label: 'SUSPICIOUS – Requires further verification',
        shortLabel: 'Suspicious',
        textClass: 'text-amber-400',
        surfaceClass: 'bg-amber-950/30',
        borderClass: 'border-amber-900/60',
        barClass: 'bg-amber-500',
      };
    case 'NOT SPAM':
    default:
      return {
        label: 'NOT SPAM',
        shortLabel: 'Not Spam',
        textClass: 'text-emerald-400',
        surfaceClass: 'bg-emerald-950/30',
        borderClass: 'border-emerald-900/60',
        barClass: 'bg-emerald-500',
      };
  }
}

export function getRiskTextClass(risk: RiskLevel): string {
  switch (risk) {
    case 'CRITICAL':
      return 'text-red-300';
    case 'HIGH':
      return 'text-red-400';
    case 'MEDIUM':
      return 'text-amber-400';
    case 'LOW':
    default:
      return 'text-emerald-400';
  }
}
