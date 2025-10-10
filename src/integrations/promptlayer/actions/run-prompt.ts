import { z } from "zod";
import type { ConnectorConfig } from "../../../schemas";
import type {
  IntegrationActionExecutePayload,
  IntegrationActionExecuteResult,
} from "../../../../types";
import type { PromptResponse } from "../../../../lib/promptlayer";
import { PromptLayer } from "promptlayer";

export const zodRunPromptActionConfig = z.object({
  promptName: z.string(),
  releaseLabel: z.string(),
  inputVariables: z.string().optional(),
});

export type RunPromptActionConfig = z.infer<typeof zodRunPromptActionConfig>;

export type RunPromptActionPayload = IntegrationActionExecutePayload<
  ConnectorConfig,
  RunPromptActionConfig
>;

export type RunPromptActionResult = IntegrationActionExecuteResult;

const promptLayerClient = new PromptLayer({
  apiKey: process.env.PROMPTLAYER_API_KEY,
});

export const runPromptAction = async (
  payload: RunPromptActionPayload,
): Promise<RunPromptActionResult> => {
  const { config } = payload;

  const { promptName, releaseLabel } = config;

  let inputVariables: Record<string, unknown>;
  try {
    inputVariables = config.inputVariables
      ? JSON.parse(config.inputVariables)
      : {};
  } catch (parseError) {
    return {
      outcome: "executed",
      title: "Invalid input variables",
      data: {
        success: false,
        error: `Failed to parse inputVariables as JSON: ${
          parseError instanceof Error ? parseError.message : parseError
        }`,
      },
    };
  }

  try {
    const response = (await promptLayerClient.run({
      promptName,
      promptReleaseLabel: releaseLabel,
      inputVariables,
    })) as PromptResponse;
    const content = response.raw_response.choices[0].message.content;
    const responseFormat =
      response.prompt_blueprint.metadata.model.parameters.response_format;

    if (responseFormat?.type === "json_object") {
      return {
        outcome: "executed",
        title: "Prompt executed",
        data: {
          success: true,
          content: JSON.parse(content || "{}"),
          response_format: "json_object",
        },
      };
    }

    return {
      outcome: "executed",
      title: "Prompt executed",
      data: {
        success: true,
        content,
        response_format: "text",
      },
    };
  } catch (error) {
    return {
      outcome: "executed",
      title: "Prompt executed",
      data: {
        success: false,
        error: error instanceof Error ? error.message : error,
      },
    };
  }
};
