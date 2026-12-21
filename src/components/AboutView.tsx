import { useState } from 'react';
import { Globe, Lock, ShieldCheck } from 'lucide-react';
import type { PageId } from '../types.ts';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

const EDITORIAL_IMAGE =
  '/src/assets/images/digital_protection_editorial_1797855049217.jpg';

const INSPECTION_CRITERIA = [
  'Suspicious links and shortened URLs',
  'Requests for passwords, PINs, OTPs, or personal data',
  'Fake prizes, lotteries, and unexpected rewards',
  'Financial fraud and mobile money scams',
  'Urgent pressure tactics intended to rush decisions',
  'Impersonation of banks, government agencies, or known contacts',
  'Suspicious attachments or software download requests',
  'Phishing and credential-harvesting language',
  'Social engineering and emotional manipulation',
  'Unusual sender claims and irregular message patterns',
];

const REGIONAL_SCAM_PATTERNS = [
  {
    title: 'Mobile Money Reversal Scams',
    detail:
      'Fraudulent notifications claiming funds were sent in error and urging the recipient to send money back or reveal a wallet PIN.',
  },
  {
    title: 'Fake Bank & Verification Alerts',
    detail:
      'Messages impersonating local or international banks claiming an account is suspended and linking to a lookalike verification page.',
  },
  {
    title: 'Job & Scholarship Scams',
    detail:
      'Unsolicited recruitment offers or full scholarships requesting upfront processing fees or passport copies through unofficial channels.',
  },
  {
    title: 'WhatsApp Impersonation',
    detail:
      'Attackers posing as a family member or friend using a new phone number and requesting urgent financial help via mobile transfer.',
  },
];

export function AboutView({ onNavigate }: AboutViewProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="space-y-12">
      {/* Intro split */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-center space-y-5 lg:col-span-7">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            About SpamGuard AI
          </h1>
          <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
            SpamGuard AI is an AI-powered cybersecurity application designed to
            help individuals identify spam, phishing attempts, fraudulent
            messages, and suspicious online communications.
          </p>
          <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
            Traditional keyword filters often mislabel legitimate messages that
            happen to contain words like &ldquo;account&rdquo;, &ldquo;money&rdquo;,
            or &ldquo;urgent&rdquo;, while missing carefully worded scams. By
            using modern artificial intelligence to evaluate intent, tone,
            structure, and context, SpamGuard AI helps users make calmer, safer
            decisions before clicking a link or replying to an unexpected message.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onNavigate('scanner')}
              className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Try the Message Scanner
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#1A2C46] bg-[#0B1526] lg:col-span-5">
          {!imgError ? (
            <img
              src={EDITORIAL_IMAGE}
              alt="Smartphone and dark anodized keycard representing personal digital security"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-64 w-full object-cover lg:h-full"
            />
          ) : (
            <div className="flex h-64 flex-col items-center justify-center bg-gradient-to-br from-[#0B1526] to-[#11223D] p-8 text-center lg:h-full">
              <ShieldCheck
                className="h-12 w-12 text-sky-400"
                aria-hidden="true"
              />
              <p className="mt-3 font-display text-sm font-semibold text-slate-200">
                Context-Aware Message Protection
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Ten Inspection Criteria */}
      <section className="space-y-4 border-t border-[#1A2C46] pt-10">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-semibold text-white">
            What the AI Evaluates
          </h2>
          <p className="max-w-2xl text-sm text-slate-400">
            Every submitted message is reviewed holistically across ten core
            cybersecurity risk dimensions before receiving a classification.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-x-8 gap-y-3 pt-2 md:grid-cols-2">
          {INSPECTION_CRITERIA.map((criterion, index) => (
            <li
              key={criterion}
              className="flex items-baseline gap-3 border-b border-[#1A2C46]/70 py-2.5 text-sm text-slate-300"
            >
              <span className="font-mono text-xs text-sky-400 tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{criterion}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Local & Regional Scam Awareness */}
      <section className="space-y-5 border-t border-[#1A2C46] pt-10">
        <div className="space-y-1.5">
          <h2 className="font-display text-xl font-semibold text-white">
            Local and Regional Scam Awareness
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-400">
            SpamGuard AI includes awareness of scam tactics commonly seen in The
            Gambia and across Africa. Mentioning a local mobile money service,
            Gambian bank, or regional institution never triggers a spam label by
            itself—the AI evaluates the actual intent and context of each message.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {REGIONAL_SCAM_PATTERNS.map((pattern) => (
            <article
              key={pattern.title}
              className="rounded-lg border border-[#1A2C46] bg-[#0B1526] p-5"
            >
              <h3 className="font-display text-sm font-semibold text-white">
                {pattern.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {pattern.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Privacy & Language Readiness */}
      <section className="grid grid-cols-1 gap-6 border-t border-[#1A2C46] pt-10 md:grid-cols-2">
        <div className="rounded-lg border border-[#1A2C46] bg-[#0B1526] p-5">
          <Lock className="h-5 w-5 text-sky-400" aria-hidden="true" />
          <h3 className="mt-3 font-display text-sm font-semibold text-white">
            Privacy and Local Storage
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Scan history is kept only in your browser&apos;s local storage so you
            can review or clear it at any time. API communication is handled
            server-side with no permanent server-side message retention.
          </p>
        </div>

        <div className="rounded-lg border border-[#1A2C46] bg-[#0B1526] p-5">
          <Globe className="h-5 w-5 text-sky-400" aria-hidden="true" />
          <h3 className="mt-3 font-display text-sm font-semibold text-white">
            Built for Multilingual Growth
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            SpamGuard AI currently supports English analysis, with its backend
            request structure designed to add French, Portuguese, Arabic, and
            regional languages in future updates.
          </p>
        </div>
      </section>

      {/* Educational Disclaimer */}
      <section className="rounded-lg border border-amber-900/60 bg-amber-950/20 p-6">
        <h2 className="font-display text-sm font-semibold text-amber-300">
          Educational Disclaimer
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-200">
          SpamGuard AI is an educational cybersecurity tool. Its results are
          AI-generated and may not always be accurate. Users should independently
          verify suspicious communications before taking action.
        </p>
      </section>
    </div>
  );
}
