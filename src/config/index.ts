import { z } from 'zod';

const envSchema = z.object({
  VITE_APP_TRAVEL_JOURNAL_API_URL: z.url().default('http://localhost:8000')
});

const parsedEnv = envSchema.safeParse(import.meta.env);

if (!parsedEnv.success) {
  // There is no process to exit in the browser, so stop the app with an error instead
  throw new Error(`Invalid environment variables:\n${z.prettifyError(parsedEnv.error)}`);
}

export const { VITE_APP_TRAVEL_JOURNAL_API_URL } = parsedEnv.data;
