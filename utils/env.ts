function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

try {
  process.loadEnvFile();
} catch (e) {}

export const env = {
  SLACK_SIGNING_SECRET: requireEnv("SLACK_SIGNING_SECRET"),
  SLACK_BOT_TOKEN: requireEnv("SLACK_BOT_TOKEN"),
  SLACK_APP_TOKEN: process.env.SLACK_APP_TOKEN,
  WELCOME_CHANNEL: requireEnv("WELCOME_CHANNEL"),
  DATABASE_URL: process.env.DATABASE_URL,
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV,
  DEV_CHANNEL: process.env.DEV_CHANNEL,
};
