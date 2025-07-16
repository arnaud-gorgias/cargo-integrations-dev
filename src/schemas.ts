import { z } from "zod";

export const zodConnectorConfig = z.object({});
export type ConnectorConfig = z.infer<typeof zodConnectorConfig>;

export const zodModelConfig = z.object({});
export type ModelConfig = z.infer<typeof zodModelConfig>;

export const zodRecordsExtratorMeta = z.object({
  offset: z.number(),
});
export type ModelMeta = z.infer<typeof zodRecordsExtratorMeta>;
