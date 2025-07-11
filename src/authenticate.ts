import type {
  IntegrationAuthenticatePayload,
  IntegrationAuthenticateResult,
} from "../types";
import type { ConnectorConfig } from "./schemas";

export type AuthenticatePayload =
  IntegrationAuthenticatePayload<ConnectorConfig>;
export type AuthenticateResult = IntegrationAuthenticateResult;

export const authenticate = async (
  payload: AuthenticatePayload,
): Promise<AuthenticateResult> => {
  return {
    outcome: "success",
  };
};
