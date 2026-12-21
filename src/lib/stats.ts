import type { DashboardStats, ScanRecord } from '../types.ts';

export function computeDashboardStats(records: ScanRecord[]): DashboardStats {
  const totalScanned = records.length;
  let spamDetected = 0;
  let suspiciousCount = 0;
  let legitimateCount = 0;

  for (const record of records) {
    if (record.classification === 'SPAM') {
      spamDetected += 1;
    } else if (record.classification === 'SUSPICIOUS') {
      suspiciousCount += 1;
    } else if (record.classification === 'NOT SPAM') {
      legitimateCount += 1;
    }
  }

  const threatDetectionRate =
    totalScanned > 0
      ? Number((((spamDetected + suspiciousCount) / totalScanned) * 100).toFixed(1))
      : 0;

  return {
    totalScanned,
    spamDetected,
    suspiciousCount,
    legitimateCount,
    threatDetectionRate,
  };
}

export function formatScanDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Unknown date';
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getMessagePreview(message: string, maxLength = 72): string {
  const normalized = message.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength).trimEnd()}…`;
}
