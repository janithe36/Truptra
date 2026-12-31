import { z } from "zod";

export const LEAD_INTENTS = ["DEMO", "PILOT_APPLICATION", "INQUIRY"] as const;
export type LeadIntent = (typeof LEAD_INTENTS)[number];

export const OUTLET_COUNTS = ["1", "2-5", "6+"] as const;
export const RESTAURANT_FORMAT_OPTIONS = [
  "casual-dining",
  "cafe",
  "qsr",
  "other",
] as const;
export const TABLE_COUNT_OPTIONS = ["<15", "15-35", "35+"] as const;
export const PILOT_READINESS_OPTIONS = ["within-30-days", "exploring"] as const;

export const PAIN_POINT_CHOICES = [
  "Missed KOTs & station notes",
  "Slow group bill splits",
  "Overwhelmed waiters at peak rush",
  "High KDS / QR bundle costs",
  "GST calculation errors",
  "Replacing printed-only workflows",
] as const;

/** Normalizes +91, spaces, and dashes down to raw 10-digit Indian mobile string. */
export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export const leadRequestSchema = z.object({
  intent: z.enum(LEAD_INTENTS),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  restaurantName: z
    .string()
    .trim()
    .min(2, "Please enter your restaurant or cafe name.")
    .max(140, "Restaurant name must be 140 characters or fewer."),
  phone: z
    .string()
    .transform((v) => normalizeIndianPhone(v))
    .refine(
      (v) => /^[6-9]\d{9}$/.test(v),
      "Enter a valid 10-digit Indian mobile number starting with 6–9.",
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(160, "Email must be 160 characters or fewer."),
  city: z
    .string()
    .trim()
    .min(2, "Please enter your city.")
    .max(80, "City must be 80 characters or fewer."),
  outletCount: z.enum(OUTLET_COUNTS).default("1"),
  format: z.enum(RESTAURANT_FORMAT_OPTIONS).default("casual-dining"),
  currentPos: z.string().trim().max(120).optional().default(""),
  notes: z.string().trim().max(1200).optional().default(""),
  // Pilot-specific optional fields
  tableCount: z.enum(TABLE_COUNT_OPTIONS).optional(),
  painPoints: z.array(z.string().trim().min(1).max(80)).max(8).optional().default([]),
  pilotReadiness: z.enum(PILOT_READINESS_OPTIONS).optional(),
  // Explicit unchecked-by-default DPDP consent
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm consent so our team can contact you regarding this inquiry.",
    }),
  }),
  // Security fields
  turnstileToken: z.string().trim().max(2048).optional().default(""),
  idempotencyKey: z.string().trim().max(80).optional().default(""),
  /** Hidden honeypot trap — legitimate users leave this completely empty. */
  website: z.string().optional().default(""),
});

export type LeadRequestInput = z.input<typeof leadRequestSchema>;
export type LeadRequestValidated = z.output<typeof leadRequestSchema>;

export function formatZodFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
