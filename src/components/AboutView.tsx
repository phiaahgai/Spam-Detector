import { useState } from 'react';
import { Globe, Lock, ShieldCheck } from 'lucide-react';
import type { PageId } from '../types.ts';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

const PASTEL_SHIELD_IMAGE =
  '/src/assets/images/cyber_shield_pastel_1798210119673.jpg';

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
      {/* Intro split with pastel crystalline shield illustration */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-center space-y-5 lg:col-span-7">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#231942] sm:text-4xl">
            About{' '}
            <span className="bg-gradient-to-r from-pink-600 via-fuchsia-600 to-purple-700 bg-clip-text text-transparent">
              SpamGuard AI
            </span>
          </h1>
          <p className="text-base font-medium leading-relaxed text-[#3B2E58] sm:text-lg">
            SpamGuard AI is an AI-powered cybersecurity application designed to
            help individuals identify spam, phishing attempts, fraudulent
            messages, and suspicious online communications.
          </p>
          <p className="text-sm leading-relaxed text-[#5B4E75] sm:text-base">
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
              className="btn-gradient inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-xl px-6 py-2.5 text-sm font-semibold text-white"
            >
              Try the Message Scanner
            </button>
          </div>
        </div>

        <div className="card-soft overflow-hidden rounded-3xl bg-gradient-to-br from-pink-50 via-purple-50 to-sky-50 lg:col-span-5">
          {!imgError ? (
            <img
              src={PASTEL_SHIELD_IMAGE}
              alt="Translucent pastel pink, lavender, and light blue crystalline cybersecurity shield illustration"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-64 w-full object-cover lg:h-full"
            />
          ) : (
            <div className="flex h-64 flex-col items-center justify-center p-8 text-center lg:h-full">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-md">
                <ShieldCheck className="h-9 w-9" aria-hidden="true" />
              </span>
              <p className="mt-4 font-display text-sm font-bold text-purple-900">
                Context-Aware Message Protection
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Ten Inspection Criteria */}
      <section className="space-y-4 border-t border-purple-100 pt-10">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-bold text-[#231942]">
            What the AI Evaluates
          </h2>
          <p className="max-w-2xl text-sm text-[#5B4E75]">
            Every submitted message is reviewed holistically across ten core
            cybersecurity risk dimensions before receiving a classification.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-x-8 gap-y-2 pt-2 md:grid-cols-2">
          {INSPECTION_CRITERIA.map((criterion, index) => (
            <li
              key={criterion}
              className="flex items-baseline gap-3 border-b border-purple-100 py-3 text-sm text-[#3B2E58]"
            >
              <span className="font-mono text-xs font-semibold text-fuchsia-600 tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{criterion}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Local & Regional Scam Awareness */}
      <section className="space-y-5 border-t border-purple-100 pt-10">
        <div className="space-y-1.5">
          <h2 className="font-display text-xl font-bold text-[#231942]">
            Local and Regional Scam Awareness
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-[#5B4E75]">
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
              className="card-soft rounded-2xl p-5"
            >
              <h3 className="font-display text-sm font-bold text-purple-900">
                {pattern.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B4E75]">
                {pattern.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Privacy & Language Readiness */}
      <section className="grid grid-cols-1 gap-6 border-t border-purple-100 pt-10 md:grid-cols-2">
        <div className="card-soft rounded-2xl p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-display text-sm font-bold text-[#231942]">
            Privacy and Local Storage
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#5B4E75]">
            Scan history is kept only in your browser&apos;s local storage so you
            can review or clear it at any time. API communication is handled
            server-side with no permanent server-side message retention.
          </p>
        </div>

        <div className="card-soft rounded-2xl p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-pink-600">
            <Globe className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-display text-sm font-bold text-[#231942]">
            Built for Multilingual Growth
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#5B4E75]">
            SpamGuard AI currently supports English analysis, with its backend
            request structure designed to add French, Portuguese, Arabic, and
            regional languages in future updates.
          </p>
        </div>
      </section>

      {/* Educational Disclaimer */}
      <section className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50/70 to-pink-50/50 p-6 shadow-sm">
        <h2 className="font-display text-sm font-bold text-amber-800">
          Educational Disclaimer
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4C3F6B]">
          SpamGuard AI is an educational cybersecurity tool. Its results are
          AI-generated and may not always be accurate. Users should independently
          verify suspicious communications before taking action.
        </p>
      </section>
    </div>
  );
}
