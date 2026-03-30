import crypto from "node:crypto";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9()\-\s]{7,20}$/;

export function isValidEmail(email: string) {
  return EMAIL_PATTERN.test(email.trim());
}

export function isValidPhone(phone: string) {
  return PHONE_PATTERN.test(phone.trim());
}

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function normalizePhone(phone?: string) {
  if (!phone) {
    return "";
  }

  return phone.replace(/[^\d+]/g, "").trim();
}

export function hashIdentifier(value: string) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

export function createReportId(seed: string) {
  return `${seed.slice(0, 8)}-${seed.slice(8, 12)}-${Date.now().toString(36)}`;
}

export function maskEmail(email: string) {
  const [localPart, domain] = email.split("@");
  const visible = localPart.slice(0, 2);
  const maskedLocal = `${visible}${"*".repeat(Math.max(localPart.length - 2, 2))}`;

  return `${maskedLocal}@${domain}`;
}
