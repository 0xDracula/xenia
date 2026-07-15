import path from "node:path";
import { defineConfig } from "prisma/config";

try {
  process.loadEnvFile();
} catch (e) {}

export default defineConfig({
  schema: path.join(import.meta.dirname, "prisma", "schema.prisma"),
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
