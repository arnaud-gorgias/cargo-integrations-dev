import type { IntegrationManifest } from "../../types";
import { promptlayerManifest } from "./promptlayer";

const manifests: Record<string, IntegrationManifest> = {
  promptlayer: promptlayerManifest,
  // gorgias: gorgiasManifest,
};

export const getManifest = (integrationSlug: string): IntegrationManifest => {
  const manifest = manifests[integrationSlug];
  if (!manifest) {
    throw new Error(`Manifest not found for integration: ${integrationSlug}`);
  }
  return manifest;
};

export const getAvailableIntegrations = (): string[] => {
  return Object.keys(manifests);
};
