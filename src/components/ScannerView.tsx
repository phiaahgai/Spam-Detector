import { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Eraser,
  Globe,
  Loader2,
  ScanSearch,
} from 'lucide-react';
import type { PageId, ScanRecord, ScanResult } from '../types.ts';
import { SAMPLE_MESSAGES, SUPPORTED_LANGUAGES } from '../data/samples.ts';
import { validateScanResult } from '../lib/validation.ts';
import { AnalysisResultPanel } from './AnalysisResultPanel.tsx';

const MAX_LENGTH = 5000;
const MIN_LENGTH = 3;

interface ScannerViewProps {
  onScanComplete: (record: ScanRecord) => void;
  onNavigate: (page: PageId) => void;
}

export function ScannerView({ onScanComplete, onNavigate }: ScannerViewProps) {
  const [message, setMessage] = useState('');
  const [language, setLanguage] = useState('en');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<ScanResult | null>(null);
  const [activeSampleGroup, setActiveSampleGroup] = useState<
    'All' | 'Spam & Phishing' | 'Regional Scams' | 'Legitimate'
  >('All');

  const inFlightRef = useRef(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const trimmedLength = message.trim().length;
  const charCount = message.length;

  const filteredSamples =
    activeSampleGroup === 'All'
      ? SAMPLE_MESSAGES
      : SAMPLE_MESSAGES.filter((sample) => sample.group === activeSampleGroup);

  const handleLoadSample = (text: string) => {
    if (isAnalyzing) return;
    setMessage(text);
    setError(null);
    textareaRef.current?.focus();
  };

  const handleClear = () => {
    if (isAnalyzing) return;
    setMessage('');
    setError(null);
    setCurrentResult(null);
    textareaRef.current?.focus();
  };

  const handleAnalyse = async () => {
    if (inFlightRef.current || isAnalyzing) return;

    const trimmed = message.trim();
    if (trimmed.length === 0) {
      setError(
        'Please paste or type a suspicious message before clicking Analyse Message.'
      );
      textareaRef.current?.focus();
      return;
    }

    if (trimmed.length < MIN_LENGTH) {
      setError(
        `Please enter at least ${MIN_LENGTH} characters so the AI has enough context to analyse.`
      );
      textareaRef.current?.focus();
      return;
    }

    if (trimmed.length > MAX_LENGTH) {
      setError(
        `Your message exceeds the ${MAX_LENGTH.toLocaleString()}-character limit. Please shorten it and try again.`
      );
      return;
    }

    inFlightRef.current = true;
    setIsAnalyzing(true);
    setError(null);
    setCurrentResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, language }),
      });

      let payload: unknown = null;
      try {
        payload = await response.json();
      } catch {
        throw new Error(
          'Received an unreadable response from the server. Please try again.'
        );
      }

      if (!response.ok) {
        const apiError =
          typeof payload === 'object' &&
          payload !== null &&
          'error' in payload &&
          typeof (payload as { error: unknown }).error === 'string'
            ? (payload as { error: string }).error
            : 'The AI analysis service is currently unavailable. Please try again shortly.';
        throw new Error(apiError);
      }

      const validated = validateScanResult(payload);
      if (!validated) {
        throw new Error(
          'The AI response did not pass validation. Please retry your scan.'
        );
      }

      const recordId =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `scan-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

      const record: ScanRecord = {
        ...validated,
        id: recordId,
        message: trimmed,
      };

      setCurrentResult(validated);
      onScanComplete(record);
    } catch (err) {
      const fallback =
        'Unable to connect to the AI analysis service. Please check your connection and try again.';
      setError(err instanceof Error ? err.message : fallback);
    } finally {
      inFlightRef.current = false;
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Message Scanner
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Paste any SMS, email, WhatsApp, or social media message below. Our AI
          analyses intent, context, links, and social engineering tactics rather
          than simple keyword matching.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left column: Input workspace + result */}
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-lg border border-[#1A2C46] bg-[#0B1526] p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <label
                htmlFor="message-input"
                className="font-display text-sm font-semibold text-white"
              >
                Message Content
              </label>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <label htmlFor="language-select" className="sr-only">
                  Analysis language
                </label>
                <select
                  id="language-select"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  disabled={isAnalyzing}
                  className="cursor-pointer rounded border border-[#1A2C46] bg-[#060D1A] px-2.5 py-1 text-xs text-slate-200 disabled:opacity-60"
                >
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <option
                      key={lang.code}
                      value={lang.code}
                      disabled={!lang.available}
                    >
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <textarea
              ref={textareaRef}
              id="message-input"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError(null);
              }}
              disabled={isAnalyzing}
              rows={8}
              maxLength={MAX_LENGTH + 100}
              placeholder="Paste your suspicious message here for AI analysis..."
              className="w-full resize-y rounded-md border border-[#1A2C46] bg-[#060D1A] px-4 py-3.5 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none disabled:opacity-60"
            />

            <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <p
                className={`font-mono text-xs tabular-nums ${
                  charCount > MAX_LENGTH ? 'text-red-400' : 'text-slate-400'
                }`}
              >
                {charCount.toLocaleString()} / {MAX_LENGTH.toLocaleString()}{' '}
                characters
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={isAnalyzing || (message.length === 0 && !currentResult && !error)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-[#1A2C46] px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-[#0F1D33] hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Eraser className="h-4 w-4" aria-hidden="true" />
                  Clear
                </button>

                <button
                  type="button"
                  onClick={handleAnalyse}
                  disabled={isAnalyzing || trimmedLength === 0}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Analysing…
                    </>
                  ) : (
                    <>
                      <ScanSearch className="h-4 w-4" aria-hidden="true" />
                      Analyse Message
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Error state */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-lg border border-red-900/70 bg-red-950/35 px-4 py-3.5 text-sm text-red-200"
            >
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-red-400"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-semibold text-red-300">
                  Analysis could not be completed
                </p>
                <p className="text-red-200/90">{error}</p>
              </div>
            </div>
          )}

          {/* Loading state */}
          {isAnalyzing && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-lg border border-[#1A2C46] bg-[#0B1526] p-6"
            >
              <div className="flex items-center gap-3">
                <Loader2
                  className="h-5 w-5 animate-spin text-sky-400"
                  aria-hidden="true"
                />
                <p className="font-display text-sm font-semibold text-white">
                  Analysing message context and risk indicators…
                </p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Checking links, urgency cues, impersonation signals, credential
                requests, and regional scam patterns.
              </p>
              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[#14243D]">
                <div className="animate-scan-bar h-full w-2/5 rounded-full bg-sky-500" />
              </div>
            </div>
          )}

          {/* AI Analysis Output */}
          {currentResult && !isAnalyzing && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-lg font-semibold text-white">
                  AI Analysis Result
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('history')}
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs font-medium text-sky-400 transition-colors hover:text-sky-300"
                >
                  Saved to Scan History
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <AnalysisResultPanel result={currentResult} />
            </div>
          )}
        </div>

        {/* Right column: Realistic sample test messages */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-lg border border-[#1A2C46] bg-[#0B1526] p-5">
            <h2 className="font-display text-base font-semibold text-white">
              Sample Messages
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Select an example to load it into the scanner and test how the AI
              distinguishes scams from legitimate communication.
            </p>

            {/* Interactive filter controls */}
            <div className="mt-4 flex flex-wrap gap-1 rounded-md bg-[#060D1A] p-1">
              {(
                ['All', 'Spam & Phishing', 'Regional Scams', 'Legitimate'] as const
              ).map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setActiveSampleGroup(group)}
                  className={`cursor-pointer whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                    activeSampleGroup === group
                      ? 'bg-[#14243D] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {group === 'Spam & Phishing' ? 'Phishing' : group === 'Regional Scams' ? 'Regional' : group}
                </button>
              ))}
            </div>

            <div className="mt-4 divide-y divide-[#1A2C46]">
              {filteredSamples.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleLoadSample(sample.text)}
                  disabled={isAnalyzing}
                  className="group block w-full cursor-pointer py-3.5 text-left transition-colors first:pt-1 last:pb-1 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-slate-100 transition-colors group-hover:text-sky-300">
                      {sample.title}
                    </span>
                    <span
                      className={`shrink-0 text-[11px] font-medium ${
                        sample.group === 'Legitimate'
                          ? 'text-emerald-400'
                          : sample.group === 'Regional Scams'
                            ? 'text-amber-400'
                            : 'text-red-400'
                      }`}
                    >
                      {sample.group === 'Legitimate'
                        ? 'Legitimate'
                        : sample.group === 'Regional Scams'
                          ? 'Regional'
                          : 'Scam'}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {sample.text}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
