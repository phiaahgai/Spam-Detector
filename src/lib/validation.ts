import type {
  AnalyzedFactor,
  Classification,
  FactorStatus,
  RiskLevel,
  ScanRecord,
  ScanResult,
} from '../types.ts';

const VALID_CLASSIFICATIONS: ReadonlySet<string> = new Set([
  'SPAM',
  'NOT SPAM',
  'SUSPICIOUS',
]);

const VALID_RISK_LEVELS: ReadonlySet<string> = new Set([
  'LOW',
  'MEDIUM',
  'HIGH',
  'CRITICAL',
]);

const VALID_FACTOR_STATUSES: ReadonlySet<string> = new Set([
  'flagged',
  'clear',
  'uncertain',
]);

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function validateScanResult(raw: unknown): ScanResult | null {
  if (!isObject(raw)) return null;

  const classification =
    typeof raw.classification === 'string'
      ? raw.classification.trim().toUpperCase()
      : '';
  if (!VALID_CLASSIFICATIONS.has(classification)) return null;

  const riskLevel =
    typeof raw.riskLevel === 'string' ? raw.riskLevel.trim().toUpperCase() : '';
  if (!VALID_RISK_LEVELS.has(riskLevel)) return null;

  const confidenceNum = Number(raw.confidenceScore);
  if (!Number.isFinite(confidenceNum)) return null;
  const confidenceScore = Math.max(0, Math.min(100, Math.round(confidenceNum)));

  const explanation =
    typeof raw.explanation === 'string' ? raw.explanation.trim() : '';
  const recommendedAction =
    typeof raw.recommendedAction === 'string'
      ? raw.recommendedAction.trim()
      : '';
  const securityAdvice =
    typeof raw.securityAdvice === 'string' ? raw.securityAdvice.trim() : '';

  if (!explanation || !recommendedAction || !securityAdvice) return null;

  const category =
    typeof raw.category === 'string' && raw.category.trim().length > 0
      ? raw.category.trim()
      : 'Message Analysis';

  const warningSigns: string[] = Array.isArray(raw.warningSigns)
    ? raw.warningSigns
        .filter((item): item is string => typeof item === 'string')
        .map((item) => item.trim())
        .filter((item) => item.length > 0)
    : [];

  const analyzedFactors: AnalyzedFactor[] = Array.isArray(raw.analyzedFactors)
    ? raw.analyzedFactors
        .filter(isObject)
        .map((item) => {
          const name = typeof item.name === 'string' ? item.name.trim() : '';
          const detail =
            typeof item.detail === 'string' ? item.detail.trim() : '';
          const statusRaw =
            typeof item.status === 'string'
              ? item.status.trim().toLowerCase()
              : '';
          const status: FactorStatus = VALID_FACTOR_STATUSES.has(statusRaw)
            ? (statusRaw as FactorStatus)
            : 'uncertain';
          return { name, status, detail };
        })
        .filter((item) => item.name.length > 0 && item.detail.length > 0)
    : [];

  const language =
    typeof raw.language === 'string' && raw.language.trim().length > 0
      ? raw.language.trim()
      : 'en';

  const analyzedAt =
    typeof raw.analyzedAt === 'string' && !Number.isNaN(Date.parse(raw.analyzedAt))
      ? raw.analyzedAt
      : new Date().toISOString();

  return {
    classification: classification as Classification,
    riskLevel: riskLevel as RiskLevel,
    confidenceScore,
    category,
    explanation,
    warningSigns,
    recommendedAction,
    securityAdvice,
    analyzedFactors,
    language,
    analyzedAt,
  };
}

export function validateScanRecord(raw: unknown): ScanRecord | null {
  if (!isObject(raw)) return null;
  if (typeof raw.id !== 'string' || raw.id.trim().length === 0) return null;
  if (typeof raw.message !== 'string' || raw.message.trim().length === 0) {
    return null;
  }

  const base = validateScanResult(raw);
  if (!base) return null;

  return {
    ...base,
    id: raw.id.trim(),
    message: raw.message,
  };
}
