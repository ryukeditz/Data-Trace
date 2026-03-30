export type RiskLevel = "Low" | "Medium" | "High";
export type ExposureSeverity = "low" | "medium" | "high";
export type ScanSource = "hibp" | "mock";

export interface ExposureRecord {
  name: string;
  title: string;
  domain: string;
  breachDate: string;
  addedDate?: string;
  dataClasses: string[];
  summary: string;
  riskWeight: ExposureSeverity;
  verified?: boolean;
  isSensitive?: boolean;
  isSpamList?: boolean;
}

export interface Recommendation {
  title: string;
  description: string;
  priority: ExposureSeverity;
}

export interface FutureSignal {
  title: string;
  status: string;
  description: string;
}

export interface ScanReport {
  reportId: string;
  maskedEmail: string;
  hashedEmail: string;
  phoneHash?: string;
  scannedAt: string;
  source: ScanSource;
  breachCount: number;
  passwordExposed: boolean;
  phoneExposed: boolean;
  privacyScore: number;
  riskLevel: RiskLevel;
  exposures: ExposureRecord[];
  recommendations: Recommendation[];
  futureSignals: FutureSignal[];
  disclaimer: string;
  notes: string[];
}

export interface ScanPayload {
  email: string;
  phone?: string;
  botToken?: string;
}
