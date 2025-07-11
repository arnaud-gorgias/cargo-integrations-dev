import { z } from "zod";

export const zodConnectorConfig = z.object({});
export type ConnectorConfig = z.infer<typeof zodConnectorConfig>;

export const zodReadActionConfig = z.object({
  promptName: z.string(),
  releaseLabel: z.string(),
  inputVariables: z.string().optional(),
});

export type ReadActionConfig = z.infer<typeof zodReadActionConfig>;

export const zodModelConfig = z.object({});
export type ModelConfig = z.infer<typeof zodModelConfig>;

export const zodRecordsExtratorMeta = z.object({
  offset: z.number(),
});
export type ModelMeta = z.infer<typeof zodRecordsExtratorMeta>;
