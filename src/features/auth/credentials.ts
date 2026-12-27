import { z } from "zod";

const credentialsSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export type Credentials = z.infer<typeof credentialsSchema>;

export function parseCredentials(formData: FormData): Credentials | null {
  const values = Object.fromEntries(formData);

  const result = credentialsSchema.safeParse(values);

  if (!result.success) {
    return null;
  }

  return result.data;
}
