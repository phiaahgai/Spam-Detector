export type Classification = 'SPAM' | 'NOT SPAM' | 'SUSPICIOUS';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type FactorStatus = 'flagged' | 'clear' | 'uncertain';

export type PageId = 'dashboard' | 'scanner' | 'history' | 'about';

export interface AnalyzedFactor {
  name: string;
  status: FactorStatus;
  detail: string;
}

export interface ScanResult {
  classification: Classification;
  riskLevel: RiskLevel;
  confidenceScore: number;
  category: string;
  explanation: string;
  warningSigns: string[];
  recommendedAction: string;
  securityAdvice: string;
  analyzedFactors: AnalyzedFactor[];
  language: string;
  analyzedAt: string;
}

export interface ScanRecord extends ScanResult {
  id: string;
  message: string;
}

export interface DashboardStats {
  totalScanned: number;
  spamDetected: number;
  suspiciousCount: number;
  legitimateCount: number;
  threatDetectionRate: number;
}

export interface SampleMessage {
  id: string;
  title: string;
  group: 'Spam & Phishing' | 'Regional Scams' | 'Legitimate';
  text: string;
  hint: string;
}

export interface LanguageOption {
  code: string;
  label: string;
  available: boolean;
}
