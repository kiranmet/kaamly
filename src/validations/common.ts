import { z } from "zod";

import { isValidIndianPin, normalizeIndianPhone } from "@/lib/india/location";

export const indianPinSchema = z
  .string()
  .trim()
  .refine(isValidIndianPin, { message: "Enter a valid 6-digit Indian PIN code" });

export const indianPhoneSchema = z
  .string()
  .trim()
  .transform((v, ctx) => {
    const normalized = normalizeIndianPhone(v);
    if (!normalized) {
      ctx.addIssue({ code: "custom", message: "Enter a valid 10-digit Indian mobile number" });
      return z.NEVER;
    }
    return normalized;
  });

export const emailSchema = z.string().trim().email("Enter a valid email");
