"use client";

import { startTransition, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail, Phone } from "lucide-react";

import { ScanLoader } from "@/components/scan-loader";
import { saveReport } from "@/hooks/use-report-storage";
import type { ScanPayload, ScanReport } from "@/utils/security/types";

export function ScanForm() {
  const router = useRouter();
  const [form, setForm] = useState<ScanPayload>({ email: "", phone: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const email = form.email.trim();
    const phone = form.phone?.trim();

    if (!email) {
      setError("Please enter the email address you want to scan.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          phone,
        }),
      });

      const payload = (await response.json()) as
        | { report: ScanReport }
        | { error: string };

      if (!response.ok || !("report" in payload)) {
        throw new Error(
          "error" in payload ? payload.error : "Unable to complete your scan.",
        );
      }

      saveReport(payload.report);
      startTransition(() => router.push("/results"));
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Unable to complete your scan.",
      );
      setLoading(false);
    }
  }

  if (loading) {
    return <ScanLoader />;
  }

  return (
    <form onSubmit={onSubmit} className="surface-card space-y-6 p-7">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--muted)]">
          Start a scan
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-[color:var(--foreground)]">
          Check your privacy exposure in under a minute
        </h2>
        <p className="text-sm leading-7 text-[color:var(--muted)]">
          Your raw email is never saved in the report. Results are based on known
          breach intelligence, not guaranteed total discovery.
        </p>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium text-[color:var(--foreground)]">
          Email address
        </span>
        <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
          <Mail className="h-4 w-4 text-[color:var(--muted)]" />
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((current) => ({ ...current, email: event.target.value }))
            }
            className="w-full bg-transparent text-sm text-[color:var(--foreground)] outline-none placeholder:text-[color:var(--muted)]"
            placeholder="alex@company.com"
          />
        </div>
      </label>

      <label className="block space-y-2">
        <span className="text-sm font-medium text-[color:var(--foreground)]">
          Phone number <span className="text-[color:var(--muted)]">(optional)</span>
        </span>
        <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
          <Phone className="h-4 w-4 text-[color:var(--muted)]" />
          <input
            type="tel"
            value={form.phone}
            onChange={(event) =>
              setForm((current) => ({ ...current, phone: event.target.value }))
            }
            className="w-full bg-transparent text-sm text-[color:var(--foreground)] outline-none placeholder:text-[color:var(--muted)]"
            placeholder="+1 555 867 5309"
          />
        </div>
      </label>

      <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 px-4 py-3 text-sm text-[color:var(--muted)]">
        Bot protection placeholder is enabled. Add a production challenge such as
        Cloudflare Turnstile or hCaptcha before launch.
      </div>

      {error ? (
        <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
          {error}
        </div>
      ) : null}

      <button type="submit" className="button-primary inline-flex w-full justify-center">
        Scan My Data
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
