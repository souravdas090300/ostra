import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  AUTH_SECRET: z.string().min(1),
  APP_URL: z.string().url(),
  CRON_SECRET: z.string().min(1),
});

// Parse and validate environment variables
const parsed = envSchema.safeParse(process.env);

// `next build` collects page data by importing route modules; failing there
// when secrets aren't configured yet makes every deploy impossible. Runtime
// still validates — missing vars crash the first real request instead.
const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";

if (!parsed.success && !isBuildPhase) {
  const missing = parsed.error.issues
    .map((e) => e.path.join("."))
    .join(", ");
  throw new Error(`Missing required environment variables: ${missing}`);
}

export const env = parsed.success
  ? parsed.data
  : (process.env as unknown as z.infer<typeof envSchema>);
