import type { Integration } from "../types";
import { authenticate } from "./authenticate";
import { modelFetch } from "./model/fetch";
import { zodReadActionConfig } from "./schemas";
import { promptLayerRunPromptAction } from "./actions/promptlayer/run-prompt";
import { validateAction } from "../utils";
import { autocomplete } from "./autocomplete";
import { getManifest } from "./manifests";

export const buildIntegration = (integrationSlug: string): Integration => {
  const manifest = getManifest(integrationSlug);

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
