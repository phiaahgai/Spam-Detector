/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { PageId, ScanRecord } from './types.ts';
import {
  clearScanHistoryStorage,
  loadScanHistory,
  saveScanHistory,
} from './lib/storage.ts';
import { computeDashboardStats } from './lib/stats.ts';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { DashboardView } from './components/DashboardView.tsx';
import { ScannerView } from './components/ScannerView.tsx';
import { HistoryView } from './components/HistoryView.tsx';
import { AboutView } from './components/AboutView.tsx';
import { ScanDetailModal } from './components/ScanDetailModal.tsx';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [scanHistory, setScanHistory] = useState<ScanRecord[]>(() =>
    loadScanHistory()
  );
  const [selectedScan, setSelectedScan] = useState<ScanRecord | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const stats = useMemo(
    () => computeDashboardStats(scanHistory),
    [scanHistory]
  );

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScanComplete = (record: ScanRecord) => {
    setScanHistory((prev) => {
      const next = [record, ...prev];
      saveScanHistory(next);
      return next;
    });
    setNotice('Scan completed and saved to Scan History.');
  };

  const handleDeleteScan = (id: string) => {
    setScanHistory((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveScanHistory(next);
      return next;
    });
    if (selectedScan?.id === id) {
      setSelectedScan(null);
    }
    setNotice('Scan record removed.');
  };

  const handleClearAll = () => {
    setScanHistory([]);
    clearScanHistoryStorage();
    setSelectedScan(null);
    setNotice('All scan history has been cleared.');
  };

  return (
    <div className="flex min-h-screen flex-col text-[#231942]">
      <Header activePage={activePage} onNavigate={handleNavigate} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {activePage === 'dashboard' && (
          <DashboardView
            stats={stats}
            recentScans={scanHistory}
            onNavigate={handleNavigate}
            onViewScan={setSelectedScan}
          />
        )}

        {activePage === 'scanner' && (
          <ScannerView
            onScanComplete={handleScanComplete}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'history' && (
          <HistoryView
            records={scanHistory}
            onViewScan={setSelectedScan}
            onDeleteScan={handleDeleteScan}
            onClearAll={handleClearAll}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'about' && <AboutView onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ScanDetailModal
        record={selectedScan}
        onClose={() => setSelectedScan(null)}
        onDelete={handleDeleteScan}
      />

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-sm font-medium text-emerald-800 shadow-[0_12px_30px_-8px_rgba(147,51,234,0.22)]"
        >
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-emerald-500"
            aria-hidden="true"
          />
          <span className="flex-1">{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="cursor-pointer text-[#6B5E86] transition-colors hover:text-[#231942]"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
