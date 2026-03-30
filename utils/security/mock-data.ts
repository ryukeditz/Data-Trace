import type { ExposureRecord } from "@/utils/security/types";

const MOCK_EXPOSURES: ExposureRecord[] = [
  {
    name: "Canva",
    title: "Canva",
    domain: "canva.com",
    breachDate: "2019-05-24",
    addedDate: "2019-08-18T00:00:00Z",
    dataClasses: ["Email addresses", "Names", "Passwords"],
    summary:
      "A creative platform exposure tied to account identifiers and passwords.",
    riskWeight: "high",
    verified: true,
  },
  {
    name: "Dropbox",
    title: "Dropbox",
    domain: "dropbox.com",
    breachDate: "2012-07-01",
    addedDate: "2016-08-31T00:00:00Z",
    dataClasses: ["Email addresses", "Passwords"],
    summary:
      "A historic cloud-storage breach with credential exposure risk.",
    riskWeight: "high",
    verified: true,
  },
  {
    name: "LinkedIn",
    title: "LinkedIn",
    domain: "linkedin.com",
    breachDate: "2021-04-01",
    addedDate: "2021-06-30T00:00:00Z",
    dataClasses: [
      "Email addresses",
      "Full names",
      "Phone numbers",
      "Geographic locations",
    ],
    summary:
      "A professional-networking record set that exposed profile and phone metadata.",
    riskWeight: "medium",
    verified: true,
  },
  {
    name: "Adobe",
    title: "Adobe",
    domain: "adobe.com",
    breachDate: "2013-10-04",
    addedDate: "2013-10-05T00:00:00Z",
    dataClasses: ["Email addresses", "Password hints", "Passwords", "Usernames"],
    summary:
      "A large design-software breach that included authentication-related data.",
    riskWeight: "high",
    verified: true,
  },
  {
    name: "Twitter",
    title: "Twitter",
    domain: "twitter.com",
    breachDate: "2022-01-01",
    addedDate: "2023-01-05T00:00:00Z",
    dataClasses: ["Email addresses", "Phone numbers", "Usernames"],
    summary:
      "A social identity dataset that can increase impersonation and phishing risk.",
    riskWeight: "medium",
    verified: true,
  },
  {
    name: "Gravatar",
    title: "Gravatar",
    domain: "gravatar.com",
    breachDate: "2020-10-03",
    addedDate: "2020-10-03T00:00:00Z",
    dataClasses: ["Email addresses", "Usernames"],
    summary:
      "An avatar-service leak that may support profile correlation across services.",
    riskWeight: "low",
    verified: true,
  },
];

export function getMockExposures(
  hashedEmail: string,
  includePhoneSignals: boolean,
) {
  const seed = Number.parseInt(hashedEmail.slice(0, 8), 16);
  const desiredCount = seed % 4;

  if (desiredCount === 0) {
    return [];
  }

  const selected: ExposureRecord[] = [];

  for (let index = 0; index < desiredCount; index += 1) {
    const breach = MOCK_EXPOSURES[(seed + index * 3) % MOCK_EXPOSURES.length];

    if (!selected.some((item) => item.name === breach.name)) {
      selected.push(breach);
    }
  }

  if (
    includePhoneSignals &&
    !selected.some((item) =>
      item.dataClasses.some((dataClass) => dataClass === "Phone numbers"),
    )
  ) {
    selected.push(MOCK_EXPOSURES[2]);
  }

  return selected.slice(0, 4);
}
