export const ALLOWED_SERVICES = [
  "Architecture",
  "Interiors",
  "Enterprises",
  "Other",
] as const;

export type ValidService = (typeof ALLOWED_SERVICES)[number];

export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  service: ValidService;
  message: string;
  website?: string; // honeypot
  turnstileToken?: string;
  consentTracking?: boolean;
  eventId?: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
  form?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Accepts Indian mobile numbers (+91 9XXXXXXXXX, 09XXXXXXXXX, 9XXXXXXXXX)
 * as well as international numbers (+CC followed by digits, 7-15 total digits).
 */
export function isValidPhone(raw: string): boolean {
  const cleaned = raw.trim().replace(/[\s\-().]/g, "");
  if (!/^\+?\d+$/.test(cleaned)) return false;

  const digitsOnly = cleaned.startsWith("+") ? cleaned.slice(1) : cleaned;

  // Strict Indian checks when prefixed with 91 or starting with 0/6-9 at standard length
  if (cleaned.startsWith("+91")) {
    return /^91[6-9]\d{9}$/.test(digitsOnly);
  }
  if (digitsOnly.length === 10) {
    return /^[6-9]\d{9}$/.test(digitsOnly);
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith("0")) {
    return /^0[6-9]\d{9}$/.test(digitsOnly);
  }
  if (digitsOnly.length === 12 && digitsOnly.startsWith("91")) {
    return /^91[6-9]\d{9}$/.test(digitsOnly);
  }

  // General international E.164 range (7 to 15 digits)
  return digitsOnly.length >= 7 && digitsOnly.length <= 15;
}

export function normalizePhoneForHash(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return `91${digits}`;
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return `91${digits.slice(1)}`;
  }
  return digits;
}

export function validateEnquiry(input: Partial<EnquiryPayload>): {
  valid: boolean;
  errors: ValidationErrors;
  sanitized?: {
    name: string;
    email: string;
    phone: string;
    service: ValidService;
    message: string;
  };
} {
  const errors: ValidationErrors = {};

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const phone = typeof input.phone === "string" ? input.phone.trim() : "";
  const service = typeof input.service === "string" ? input.service.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";

  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > 160 || !EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!phone) {
    errors.phone = "Please enter your phone number.";
  } else if (phone.length > 24 || !isValidPhone(phone)) {
    errors.phone =
      "Please enter a valid Indian or international phone number.";
  }

  if (!ALLOWED_SERVICES.includes(service as ValidService)) {
    errors.service = "Please select a valid service.";
  }

  if (message.length < 10) {
    errors.message =
      "Please share a brief message (at least 10 characters).";
  } else if (message.length > 3000) {
    errors.message = "Message must be 3,000 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name,
      email,
      phone,
      service: service as ValidService,
      message,
    },
  };
}
