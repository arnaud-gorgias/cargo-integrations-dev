import type { IntegrationAction } from "../../../../types";
import { validateAction } from "../../../../utils";
import { zodRunPromptActionConfig, runPromptAction } from "./run-prompt";

export const promptlayerActions: Record<string, IntegrationAction> = {
  runPrompt: {
    execute: (payload) => runPromptAction(payload),
    validate: async (payload) =>
      validateAction(payload.config, zodRunPromptActionConfig),
  },
};
