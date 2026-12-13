import { z } from "zod";

/**
 * Strips potentially dangerous HTML/control characters from user input.
 */
export function sanitizeText(value: string): string {
  return value
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim();
}

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be under 100 characters.")
    .transform(sanitizeText),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be under 160 characters.")
    .toLowerCase(),
  phone: z
    .string()
    .trim()
    .max(24, "Phone number is too long.")
    .optional()
    .default("")
    .transform(sanitizeText),
  inquiryType: z
    .enum(["general", "reservation", "events", "dining"])
    .default("general"),
  checkIn: z.string().trim().max(32).optional().default(""),
  checkOut: z.string().trim().max(32).optional().default(""),
  guests: z.coerce.number().int().min(1).max(20).optional().default(2),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters).")
    .max(2000, "Message must be under 2000 characters.")
    .transform(sanitizeText),
});

export type ContactPayload = z.infer<typeof contactSchema>;
