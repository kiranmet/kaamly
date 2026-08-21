import { z } from "zod";

/**
 * Server-side env validation. Call from server code only.
 * Client-safe values use NEXT_PUBLIC_* and are optional at build time.
 */
const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  AUTH_SECRET: z.string().min(16).optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().optional(),
  // Razorpay — wired in Phase 10
  RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),
  RAZORPAY_WEBHOOK_SECRET: z.string().optional(),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function getServerEnv(): ServerEnv {
  const parsed = serverEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error("Invalid environment variables:", parsed.error.flatten().fieldErrors);
    throw new Error("Invalid environment variables");
  }
  return parsed.data;
}

/** Soft check for local bootstrap when DB is not yet connected. */
export function hasDatabaseUrl(): boolean {
  return Boolean(process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("CHANGE_ME"));
}
