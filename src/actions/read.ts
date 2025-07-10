import type { ConnectorConfig, ReadActionConfig } from "../dummy";
import { buildDummyClient } from "../client";
import type {
  IntegrationActionExecutePayload,
  IntegrationActionExecuteResult,
} from "../../types";
import { PromptLayer } from "promptlayer";
import { getPrompts, getReleaseLabels } from "../../lib/promptlayer";

export type ReadActionPayload = IntegrationActionExecutePayload<
  ConnectorConfig,
  ReadActionConfig
>;

export type ReadActionResult = IntegrationActionExecuteResult;

const promptLayerClient = new PromptLayer({
  apiKey: process.env.PROMPTLAYER_API_KEY,
});

export const readAction = async (
  payload: ReadActionPayload,
): Promise<ReadActionResult> => {
  const { config } = payload;
  console.log("CONFIG", config);

  const dummyClient = buildDummyClient();

  const { promptName } = config;
  console.log("PROMPT NAME", promptName);

  const prompts = await getPrompts();
  const releaseLabels = await getReleaseLabels(prompts);
  console.log("RELEASE LABELS", releaseLabels);

  const response = await promptLayerClient.run({
    promptName: "cargo_integration",
    promptVersion: 1,
  });

  return {
    outcome: "executed",
    title: "Prompt executed",
    data: {},
  };
};
