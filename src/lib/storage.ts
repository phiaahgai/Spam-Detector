import type { ScanRecord } from '../types.ts';
import { validateScanRecord } from './validation.ts';

const STORAGE_KEY = 'spamguard_ai_scan_history_v1';
const MAX_STORED_SCANS = 200;

export function loadScanHistory(): ScanRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => validateScanRecord(item))
      .filter((record): record is ScanRecord => record !== null)
      .sort(
        (a, b) =>
          new Date(b.analyzedAt).getTime() - new Date(a.analyzedAt).getTime()
      );
  } catch {
    return [];
  }
}

export function saveScanHistory(records: ScanRecord[]): boolean {
  try {
    const bounded = records.slice(0, MAX_STORED_SCANS);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bounded));
    return true;
  } catch {
    return false;
  }
}

export function clearScanHistoryStorage(): boolean {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
