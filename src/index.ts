import type { Integration } from "../types";
import { manifest } from "./manifest";
import { authenticate } from "./authenticate";
import { modelFetch } from "./model/fetch";
import { zodReadActionConfig } from "./schemas";
import { promptLayerRunPromptAction } from "./actions/promptlayer/run-prompt";
import { validateAction } from "../utils";
import { autocomplete } from "./autocomplete";

export const buildIntegration = (): Integration => {
  return {
    manifest,
    actions: {
      promptLayerRunPrompt: {
        execute: (payload) => promptLayerRunPromptAction(payload),
        validate: async (payload) =>
          validateAction(payload.config, zodReadActionConfig),
      },
    },
    autocomplete: (payload) => autocomplete(payload),
    model: {
      fetch: (payload) => modelFetch(payload),
    },
    authenticate: async (payload) => authenticate(payload),
  };
};
