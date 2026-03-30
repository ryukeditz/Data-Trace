import { NextResponse } from "next/server";

import { validateBotProtection } from "@/utils/security/bot-protection";
import { fetchHibpBreaches } from "@/utils/security/hibp";
import {
  createReportId,
  hashIdentifier,
  isValidEmail,
  isValidPhone,
  maskEmail,
  normalizeEmail,
  normalizePhone,
} from "@/utils/security/hash";
import { getMockExposures } from "@/utils/security/mock-data";
import { applyRateLimit, getClientIp } from "@/utils/security/rate-limit";
import { createScanReport } from "@/utils/security/report";
import type { ScanPayload } from "@/utils/security/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ScanPayload;
    const rawEmail = payload.email?.trim();
    const rawPhone = payload.phone?.trim();

    if (!rawEmail || !isValidEmail(rawEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    if (rawPhone && !isValidPhone(rawPhone)) {
      return NextResponse.json(
        { error: "Please provide a valid phone number or leave it blank." },
        { status: 400 },
      );
    }

    const clientIp = getClientIp(request.headers);
    const rateLimit = applyRateLimit(clientIp);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait and try again." },
        {
          status: 429,
          headers: {
            "Retry-After": Math.ceil((rateLimit.resetAt - Date.now()) / 1000).toString(),
          },
        },
      );
    }

    const botCheck = await validateBotProtection(payload.botToken);

    if (!botCheck.ok) {
      return NextResponse.json({ error: botCheck.message }, { status: 400 });
    }

    const normalizedEmail = normalizeEmail(rawEmail);
    const normalizedPhone = normalizePhone(rawPhone);
    const hashedEmail = hashIdentifier(normalizedEmail);
    const phoneHash = normalizedPhone ? hashIdentifier(normalizedPhone) : undefined;

    let source: "hibp" | "mock" = "hibp";
    let exposures;

    try {
      exposures = await fetchHibpBreaches(normalizedEmail);
    } catch {
      source = "mock";
      exposures = getMockExposures(hashedEmail, Boolean(normalizedPhone));
    }

    const report = createScanReport({
      reportId: createReportId(hashedEmail),
      maskedEmail: maskEmail(normalizedEmail),
      hashedEmail,
      phoneHash,
      source,
      exposures,
      phoneProvided: Boolean(normalizedPhone),
    });

    return NextResponse.json(
      { report },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to complete the scan right now." },
      { status: 500 },
    );
  }
}
