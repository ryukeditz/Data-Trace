import type {
  ExposureRecord,
  Recommendation,
  RiskLevel,
  ScanSource,
} from "@/utils/security/types";

type RecommendationParams = {
  exposures: ExposureRecord[];
  passwordExposed: boolean;
  phoneExposed: boolean;
  source: ScanSource;
};

export function calculatePrivacyScore(params: {
  breachCount: number;
  passwordExposed: boolean;
  phoneExposed: boolean;
}) {
  const score =
    100 -
    params.breachCount * 10 -
    (params.passwordExposed ? 5 : 0) -
    (params.phoneExposed ? 8 : 0);

  return Math.max(score, 0);
}

export function deriveRiskLevel(params: {
  privacyScore: number;
  breachCount: number;
  passwordExposed: boolean;
  phoneExposed: boolean;
}): RiskLevel {
  if (
    params.privacyScore < 60 ||
    params.breachCount >= 4 ||
    (params.passwordExposed && params.phoneExposed)
  ) {
    return "High";
  }

  if (
    params.privacyScore < 85 ||
    params.breachCount > 0 ||
    params.passwordExposed
  ) {
    return "Medium";
  }

  return "Low";
}

export function buildRecommendations(
  params: RecommendationParams,
): Recommendation[] {
  const recommendations: Recommendation[] = [
    {
      title: "Turn on phishing-resistant MFA",
      description:
        "Enable multi-factor authentication on your most important accounts, especially email, cloud storage, and banking services.",
      priority: "high",
    },
  ];

  if (params.passwordExposed) {
    recommendations.unshift({
      title: "Rotate reused passwords immediately",
      description:
        "Any breach involving password data increases credential-stuffing risk. Reset exposed passwords and replace reused credentials with unique ones.",
      priority: "high",
    });
  }

  if (params.phoneExposed) {
    recommendations.push({
      title: "Harden SMS recovery paths",
      description:
        "Where phone data appears in leaks, review SMS-based recovery, telecom account PINs, and unsolicited reset prompts.",
      priority: "medium",
    });
  }

  if (params.exposures.length === 0) {
    recommendations.push({
      title: "Keep monitoring future breach activity",
      description:
        "No confirmed breach exposures were returned in this scan, but fresh incidents appear regularly. Re-scan after major account changes or new breach news.",
      priority: "low",
    });
  } else {
    recommendations.push({
      title: "Review exposed services one by one",
      description:
        "Prioritize the platforms listed in your results dashboard, update recovery options, and remove stale connected apps.",
      priority: "medium",
    });
  }

  if (params.source === "mock") {
    recommendations.push({
      title: "Run a live scan with an HIBP API key",
      description:
        "This report is using demo-mode breach intelligence. Add a real HIBP key in production for live account lookups.",
      priority: "low",
    });
  }

  return recommendations.slice(0, 5);
}
