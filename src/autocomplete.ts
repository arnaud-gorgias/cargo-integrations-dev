import type {
  IntegrationAutocompletePayload,
  IntegrationAutocompleteResult,
} from "../types";
import type { ConnectorConfig } from "./schemas";
import { getPrompts, getReleaseLabels } from "../lib/promptlayer";

export type AutocompletePayload = IntegrationAutocompletePayload<
  ConnectorConfig,
  "listPrompts" | "listReleaseLabels",
  { promptName: string; releaseLabel: string }
>;

export const autocomplete = async (
  payload: AutocompletePayload,
): Promise<IntegrationAutocompleteResult> => {
  const prompts = await getPrompts();
  const releaseLabels = await getReleaseLabels(prompts);

  if (payload.slug === "listPrompts") {
    return {
      results: prompts.map((prompt) => ({
        label: prompt.prompt_name,
        value: prompt.prompt_name,
      })),
    };
  }

  if (payload.slug === "listReleaseLabels") {
    return {
      results: releaseLabels.map((label) => ({
        label,
        value: label,
      })),
    };
  }

  return { results: [] };
};
