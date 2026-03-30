export const siteConfig = {
  name: "DataTrace",
  description:
    "DataTrace is a browser-based privacy intelligence platform that checks where your personal data may be exposed online and translates those signals into practical next steps.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  supportEmail:
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "support@datatrace.app",
  navItems: [
    { href: "/#how-it-works", label: "How It Works" },
    { href: "/#intelligence", label: "Intelligence" },
    { href: "/#faq", label: "FAQ" },
    { href: "/contact", label: "Support" },
  ],
  futureModules: [
    {
      title: "Google Account Exposure Scan",
      status: "Coming soon",
      description:
        "Check connected Google services, exposed recovery details, and stale app permissions.",
    },
    {
      title: "Social Media Footprint Scan",
      status: "Coming soon",
      description:
        "Map public profile reach, reused handles, and exposed contact details across major networks.",
    },
    {
      title: "Data Broker Presence Detection",
      status: "Coming soon",
      description:
        "Flag likely broker listings and removal opportunities across people-search ecosystems.",
    },
  ],
  faq: [
    {
      question: "Does DataTrace guarantee that every copy of my data will be found?",
      answer:
        "No. DataTrace surfaces known breach intelligence and future privacy modules, but no privacy scanner can guarantee complete discovery across the entire internet.",
    },
    {
      question: "Do you store my raw email address?",
      answer:
        "No. DataTrace hashes identifiers for internal handling and reporting. When the HIBP live integration is enabled, the plain email is sent server-side over HTTPS only because that API requires an email lookup and does not support hashed identifiers.",
    },
    {
      question: "What happens if the breach provider is unavailable?",
      answer:
        "The website falls back to deterministic mock data so the full product experience remains usable in demo mode while clearly labeling the source.",
    },
    {
      question: "What does the privacy score mean?",
      answer:
        "The privacy score starts at 100, then decreases for confirmed breach count, password exposure, and phone exposure. It is a prioritization signal rather than a legal or security guarantee.",
    },
  ],
} as const;

export function absoluteUrl(path = "") {
  return new URL(path || "/", siteConfig.url).toString();
}
