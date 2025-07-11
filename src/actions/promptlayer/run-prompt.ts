import type { ConnectorConfig, ReadActionConfig } from "../../schemas";
import type { PromptResponse } from "../../../lib/promptlayer";
import type {
  IntegrationActionExecutePayload,
  IntegrationActionExecuteResult,
} from "../../../types";
import { PromptLayer } from "promptlayer";

export type RunPromptActionPayload = IntegrationActionExecutePayload<
  ConnectorConfig,
  ReadActionConfig
>;

export type RunPromptActionResult = IntegrationActionExecuteResult;

const promptLayerClient = new PromptLayer({
  apiKey: process.env.PROMPTLAYER_API_KEY,
});

export const promptLayerRunPromptAction = async (
  payload: RunPromptActionPayload,
): Promise<RunPromptActionResult> => {
  const { config } = payload;

  const { promptName, releaseLabel } = config;
  const inputVariables = JSON.parse(config.inputVariables ?? "{}");

  const response = (await promptLayerClient.run({
    promptName,
    promptReleaseLabel: releaseLabel,
    inputVariables,
  })) as PromptResponse;
  const content = response.prompt_blueprint.prompt_template.messages[1].content;

  return {
    outcome: "executed",
    title: "Prompt executed",
    data: {
      ...content,
    },
  };
};
