import { siteConfig } from "@/utils/site";
import {
  calculatePrivacyScore,
  buildRecommendations,
  deriveRiskLevel,
} from "@/utils/security/scoring";
import type {
  ExposureRecord,
  FutureSignal,
  ScanReport,
  ScanSource,
} from "@/utils/security/types";

type ReportParams = {
  reportId: string;
  maskedEmail: string;
  hashedEmail: string;
  phoneHash?: string;
  source: ScanSource;
  exposures: ExposureRecord[];
  phoneProvided: boolean;
};

export function createScanReport(params: ReportParams): ScanReport {
  const passwordExposed = params.exposures.some((exposure) =>
    exposure.dataClasses.some((dataClass) => /password/i.test(dataClass)),
  );

  const phoneExposed =
    params.phoneProvided &&
    params.exposures.some((exposure) =>
      exposure.dataClasses.some((dataClass) => /phone/i.test(dataClass)),
    );

  const privacyScore = calculatePrivacyScore({
    breachCount: params.exposures.length,
    passwordExposed,
    phoneExposed,
  });

  const riskLevel = deriveRiskLevel({
    privacyScore,
    breachCount: params.exposures.length,
    passwordExposed,
    phoneExposed,
  });

  const futureSignals: FutureSignal[] = siteConfig.futureModules.map((module) => ({
    title: module.title,
    status: module.status,
    description: module.description,
  }));

  const notes = [
    "DataTrace never stores raw email addresses in reports.",
    "Results reflect known breach intelligence and future privacy modules, not guaranteed total internet discovery.",
  ];

  if (params.source === "mock") {
    notes.push(
      "This report is running in demo mode because a live HIBP response was unavailable.",
    );
  }

  return {
    reportId: params.reportId,
    maskedEmail: params.maskedEmail,
    hashedEmail: params.hashedEmail,
    phoneHash: params.phoneHash,
    scannedAt: new Date().toISOString(),
    source: params.source,
    breachCount: params.exposures.length,
    passwordExposed,
    phoneExposed,
    privacyScore,
    riskLevel,
    exposures: params.exposures,
    recommendations: buildRecommendations({
      exposures: params.exposures,
      passwordExposed,
      phoneExposed,
      source: params.source,
    }),
    futureSignals,
    disclaimer:
      "DataTrace provides privacy intelligence based on available signals. It does not guarantee complete discovery of every place your data may exist.",
    notes,
  };
}
