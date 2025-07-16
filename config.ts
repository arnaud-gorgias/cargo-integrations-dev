import * as dotenv from "dotenv";

dotenv.config();

export const config = {
  host: process.env.HOST!,
  port: parseInt(process.env.PORT!, 10),
  environment: process.env.NODE_ENV,
  integrations: ["promptlayer", "gorgias"] as const,
};

export type IntegrationSlug = (typeof config.integrations)[number];
