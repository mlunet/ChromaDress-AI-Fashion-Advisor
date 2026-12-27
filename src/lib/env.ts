import { z } from "zod";

const envSchema = z.object({
  NEON_AUTH_BASE_URL: z.url({
    protocol: /^https$/,
  }),
  NEON_AUTH_COOKIE_SECRET: z.string().min(32),
  DATABASE_URL: z.url({
    protocol: /^postgres(ql)?$/,
  }),
  R2_ACCOUNT_ID: z.string().min(1),
  R2_ACCESS_KEY_ID: z.string().min(1),
  R2_SECRET_ACCESS_KEY: z.string().min(1),
  R2_BUCKET: z.string().min(1),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  throw new Error(
    `\nInvalid environmental variables:\n${z.prettifyError(result.error)}`,
  );
}

export const env = result.data;

export type Env = z.infer<typeof envSchema>;
