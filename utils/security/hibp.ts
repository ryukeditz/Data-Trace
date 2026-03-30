import type { ExposureRecord } from "@/utils/security/types";

type HibpBreach = {
  Name: string;
  Title: string;
  Domain: string;
  BreachDate: string;
  AddedDate: string;
  DataClasses: string[];
  IsVerified?: boolean;
  IsSensitive?: boolean;
  IsSpamList?: boolean;
};

export async function fetchHibpBreaches(email: string) {
  const apiKey = process.env.HIBP_API_KEY;
  const userAgent =
    process.env.HIBP_USER_AGENT ??
    "DataTrace/1.0 (contact: support@datatrace.app)";

  if (!apiKey) {
    throw new Error("HIBP_API_KEY_MISSING");
  }

  // HIBP account lookups require the plain email over HTTPS and do not support
  // hashed identifiers for breach searches. DataTrace still hashes the email
  // for internal report handling and never persists the raw value in results.
  const response = await fetch(
    `https://haveibeenpwned.com/api/v3/breachedaccount/${encodeURIComponent(
      email,
    )}?truncateResponse=false&includeUnverified=false`,
    {
      headers: {
        "hibp-api-key": apiKey,
        "user-agent": userAgent,
      },
      cache: "no-store",
    },
  );

  if (response.status === 404) {
    return [];
  }

  if (!response.ok) {
    throw new Error(`HIBP_REQUEST_FAILED:${response.status}`);
  }

  const breaches = (await response.json()) as HibpBreach[];

  return breaches.map(mapHibpBreach);
}

function mapHibpBreach(breach: HibpBreach): ExposureRecord {
  return {
    name: breach.Name,
    title: breach.Title,
    domain: breach.Domain,
    breachDate: breach.BreachDate,
    addedDate: breach.AddedDate,
    dataClasses: breach.DataClasses ?? [],
    summary: createBreachSummary(breach),
    riskWeight: deriveExposureWeight(breach.DataClasses ?? []),
    verified: breach.IsVerified,
    isSensitive: breach.IsSensitive,
    isSpamList: breach.IsSpamList,
  };
}

function deriveExposureWeight(dataClasses: string[]) {
  if (
    dataClasses.some((value) =>
      /password|security questions|credit cards|bank accounts/i.test(value),
    )
  ) {
    return "high" as const;
  }

  if (
    dataClasses.some((value) =>
      /phone|location|physical addresses|date of birth/i.test(value),
    )
  ) {
    return "medium" as const;
  }

  return "low" as const;
}

function createBreachSummary(breach: HibpBreach) {
  const preview = breach.DataClasses?.slice(0, 3).join(", ");

  if (preview) {
    return `${breach.Title} included exposed data such as ${preview.toLowerCase()}.`;
  }

  return `${breach.Title} appeared in public breach intelligence.`;
}
