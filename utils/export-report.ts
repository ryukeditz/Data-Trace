"use client";

import { jsPDF } from "jspdf";

import type { ScanReport } from "@/utils/security/types";

export function exportReportPdf(report: ScanReport) {
  const doc = new jsPDF({
    unit: "pt",
    format: "a4",
  });

  const lines = [
    `DataTrace Privacy Report`,
    `Report ID: ${report.reportId}`,
    `Scanned: ${new Date(report.scannedAt).toLocaleString()}`,
    `Identifier: ${report.maskedEmail}`,
    `Source: ${report.source === "hibp" ? "Have I Been Pwned" : "Demo mode"}`,
    `Privacy score: ${report.privacyScore}/100`,
    `Risk level: ${report.riskLevel}`,
    `Breaches found: ${report.breachCount}`,
    "",
    "Exposure summary",
    ...report.exposures.flatMap((exposure) => [
      `- ${exposure.title} (${exposure.breachDate})`,
      `  Data types: ${exposure.dataClasses.join(", ") || "Unknown"}`,
    ]),
    "",
    "Recommendations",
    ...report.recommendations.map(
      (recommendation) => `- ${recommendation.title}: ${recommendation.description}`,
    ),
    "",
    "Disclaimer",
    report.disclaimer,
  ];

  let cursorY = 56;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text(lines[0] ?? "DataTrace Privacy Report", 40, cursorY);
  cursorY += 24;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  for (const line of lines.slice(1)) {
    const wrapped = doc.splitTextToSize(line, 515);
    doc.text(wrapped, 40, cursorY);
    cursorY += wrapped.length * 14;

    if (cursorY > 770) {
      doc.addPage();
      cursorY = 56;
    }
  }

  doc.save(`datatrace-report-${report.reportId}.pdf`);
}
