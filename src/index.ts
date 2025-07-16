import type { Integration } from "../types";
import { authenticate } from "./authenticate";
import { modelFetch } from "./model/fetch";
import { autocomplete } from "./autocomplete";
import { getManifest, getActions } from "./integrations";

export const buildIntegration = (integrationSlug: string): Integration => {
  const manifest = getManifest(integrationSlug);
  const actions = getActions(integrationSlug);

  return {
    manifest,
    actions,
    autocomplete: (payload) => autocomplete(payload),
    model: {
      fetch: (payload) => modelFetch(payload),
    },
    authenticate: async (payload) => authenticate(payload),
  };
};
