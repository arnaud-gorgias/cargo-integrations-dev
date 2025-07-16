import type { IntegrationAction, IntegrationManifest } from "../../types";
import { promptlayerManifest } from "./promptlayer/manifest";
import { promptlayerActions } from "./promptlayer/actions";

const manifests: Record<string, IntegrationManifest> = {
  promptlayer: promptlayerManifest,
  // gorgias: gorgiasManifest,
};

const actions: Record<string, Record<string, IntegrationAction>> = {
  promptlayer: promptlayerActions,
  // gorgias: gorgiasActions,
};

export const getManifest = (integrationSlug: string): IntegrationManifest => {
  const manifest = manifests[integrationSlug];
  if (!manifest) {
    throw new Error(`Manifest not found for integration: ${integrationSlug}`);
  }
  return manifest;
};

export const getActions = (
  integrationSlug: string,
): Record<string, IntegrationAction> => {
  const integrationActions = actions[integrationSlug];
  if (!integrationActions) {
    throw new Error(`Actions not found for integration: ${integrationSlug}`);
  }
  return integrationActions;
};

export const getAvailableIntegrations = (): string[] => {
  return Object.keys(manifests);
};
