import type {
  IntegrationModelFetchPayload,
  IntegrationModelFetchResult,
} from "../../types";
import type { ConnectorConfig, ModelConfig, ModelMeta } from "../schemas";

export type ModelFetchPayload = IntegrationModelFetchPayload<
  ConnectorConfig,
  ModelConfig,
  ModelMeta
>;

export type ModelFetchResult = IntegrationModelFetchResult<ModelMeta>;

export const modelFetch = async (
  payload: ModelFetchPayload,
): Promise<ModelFetchResult> => {
  const { slug, meta = { offset: 0 } } = payload;

  throw new Error("Invalid slug");
};
