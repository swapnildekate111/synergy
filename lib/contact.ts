import { COUNTRIES } from "../data/countries.ts";

export interface ServiceOption {
  value: string;
  formLabel: string;
  notionLabel: string;
}

export const SERVICE_OPTIONS: readonly ServiceOption[] = [
  {
    value: "web",
    formLabel: "Web Applications & Custom Portals",
    notionLabel: "Web Applications",
  },
  {
    value: "mobile",
    formLabel: "Mobile Apps (Android & iOS)",
    notionLabel: "Mobile Apps",
  },
  {
    value: "analytics",
    formLabel: "Data Analytics & Business Intelligence",
    notionLabel: "Data Analytics",
  },
  {
    value: "ai",
    formLabel: "AI & Machine Learning Solutions",
    notionLabel: "AI & ML",
  },
  {
    value: "cloud",
    formLabel: "Cloud Infrastructure & DevOps",
    notionLabel: "Cloud & DevOps",
  },
  {
    value: "transformation",
    formLabel: "Full Legacy Modernization",
    notionLabel: "Legacy Modernization",
  },
] as const;

export const SERVICE_LABEL_MAP: Readonly<Record<string, string>> = Object.fromEntries(
  SERVICE_OPTIONS.map((option) => [option.value, option.notionLabel])
);

export const CONTACT_LIMITS = {
  nameMax: 100,
  emailMax: 150,
  companyMax: 100,
  overviewMin: 5,
  overviewMax: 5000,
  notionRichTextChunkSize: 2000,
} as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface SanitizedContactPayload {
  name: string;
  email: string;
  company: string;
  countryName: string;
  serviceLabel: string;
  overview: string;
}

export type ContactValidationResult =
  | { ok: true; isHoneypot: true }
  | { ok: true; isHoneypot: false; data: SanitizedContactPayload }
  | { ok: false; error: string };

export function validateAndSanitizeContact(
  payload: unknown
): ContactValidationResult {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { ok: false, error: "Invalid request payload." };
  }

  const record = payload as Record<string, unknown>;
  const { name, email, company, country, service, overview, _gotcha } = record;

  // Honeypot spam defense: bots automatically fill hidden fields
  if (typeof _gotcha === "string" && _gotcha.trim().length > 0) {
    return { ok: true, isHoneypot: true };
  }

  if (typeof name !== "string" || name.trim().length === 0) {
    return { ok: false, error: "Valid full name is required." };
  }

  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    return { ok: false, error: "Valid email address is required." };
  }

  if (
    typeof overview !== "string" ||
    overview.trim().length < CONTACT_LIMITS.overviewMin
  ) {
    return {
      ok: false,
      error: `Please provide a brief project overview (at least ${CONTACT_LIMITS.overviewMin} characters).`,
    };
  }

  const cleanName = name.trim().slice(0, CONTACT_LIMITS.nameMax);
  const cleanEmail = email.trim().slice(0, CONTACT_LIMITS.emailMax);
  const cleanCompany =
    typeof company === "string"
      ? company.trim().slice(0, CONTACT_LIMITS.companyMax)
      : "";
  const cleanOverview = overview.trim().slice(0, CONTACT_LIMITS.overviewMax);

  const countryCode = typeof country === "string" ? country.trim().toUpperCase() : "";
  const countryObj = COUNTRIES.find((c) => c.code === countryCode);
  const countryName = countryObj ? countryObj.name : "Not specified";

  const serviceKey = typeof service === "string" ? service.trim() : "";
  const serviceLabel = SERVICE_LABEL_MAP[serviceKey] || SERVICE_OPTIONS[0].notionLabel;

  return {
    ok: true,
    isHoneypot: false,
    data: {
      name: cleanName,
      email: cleanEmail,
      company: cleanCompany,
      countryName,
      serviceLabel,
      overview: cleanOverview,
    },
  };
}

/**
 * Splits a string into chunks that respect Notion's 2,000-character limit
 * per rich_text block.
 */
export function chunkNotionRichText(
  text: string,
  chunkSize: number = CONTACT_LIMITS.notionRichTextChunkSize
): Array<{ text: { content: string } }> {
  if (!text) {
    return [{ text: { content: "" } }];
  }

  const chunks: Array<{ text: { content: string } }> = [];
  for (let i = 0; i < text.length; i += chunkSize) {
    chunks.push({ text: { content: text.slice(i, i + chunkSize) } });
  }
  return chunks;
}

export interface RateLimiterOptions {
  windowMs: number;
  maxRequests: number;
  maxTrackedKeys?: number;
}

export interface RateLimiter {
  isRateLimited(key: string, now?: number): boolean;
  size(): number;
}

export function createRateLimiter({
  windowMs,
  maxRequests,
  maxTrackedKeys = 1000,
}: RateLimiterOptions): RateLimiter {
  const store = new Map<string, number[]>();

  function prune(now: number) {
    for (const [key, timestamps] of store.entries()) {
      const active = timestamps.filter((t) => now - t < windowMs);
      if (active.length === 0) {
        store.delete(key);
      } else {
        store.set(key, active);
      }
    }
  }

  return {
    isRateLimited(key: string, now: number = Date.now()): boolean {
      if (store.size >= maxTrackedKeys) {
        prune(now);
      }

      const timestamps = store.get(key) || [];
      const validTimestamps = timestamps.filter((time) => now - time < windowMs);

      if (validTimestamps.length >= maxRequests) {
        store.set(key, validTimestamps);
        return true;
      }

      validTimestamps.push(now);
      store.set(key, validTimestamps);
      return false;
    },
    size(): number {
      return store.size;
    },
  };
}
