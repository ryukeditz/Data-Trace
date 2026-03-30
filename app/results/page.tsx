import type { Metadata } from "next";

import { ResultsDashboard } from "@/components/results-dashboard";

export const metadata: Metadata = {
  title: "Results Dashboard",
  description:
    "Review your DataTrace privacy score, risk level, exposed services, and recommended security actions.",
};

export default function ResultsPage() {
  return (
    <section className="section-shell">
      <div className="container-shell">
        <ResultsDashboard />
      </div>
    </section>
  );
}
