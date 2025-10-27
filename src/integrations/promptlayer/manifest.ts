import type { IntegrationManifest } from "../../../types";

const svg = `<svg height="24" width="24" viewBox="0 0 600 600"><text x="50%" y="60%" fontSize="600" textAnchor="middle" dominantBaseline="middle">🍰</text></svg>`;

export const promptlayerManifest: IntegrationManifest = {
  name: "PromptLayer - Dev (DO NOT USE)",
  url: "https://promptlayer.com",
  icon: svg,
  description: "Custom integrations for PromptLayer",
  color: "#b6b7fd",
  autocompletes: [
    {
      slug: "listPrompts",
      params: {
        jsonSchema: {},
      },
    },
    {
      slug: "listReleaseLabels",
      params: {
        jsonSchema: {},
      },
    },
  ],
  dynamicSchemas: [],
  connector: {
    config: {
      jsonSchema: {
        type: "object",
      },
      uiSchema: {},
    },
  },
  actions: {
    runPrompt: {
      name: "Run Prompt",
      description: "Run a prompt from PromptLayer",
      config: {
        jsonSchema: {
          type: "object",
          properties: {
            promptName: {
              title: "Prompt name",
              type: "string",
            },
            releaseLabel: {
              title: "Release label",
              type: "string",
            },
            inputVariables: {
              $ref: "#/definitions/expression",
              title: "Input variables",
            },
          },
          required: ["promptName", "releaseLabel"],
        },
        uiSchema: {
          promptName: {
            "ui:widget": "IntegrationAutocompleteWidget",
            "ui:options": {
              slug: "listPrompts",
              allowRefresh: true,
              allowExpression: true,
              params: {},
            },
          },
          releaseLabel: {
            "ui:widget": "IntegrationAutocompleteWidget",
            "ui:options": {
              slug: "listReleaseLabels",
              allowRefresh: true,
              params: {},
            },
          },
          inputVariables: {
            "ui:widget": "ExpressionWidget",
          },
        },
      },
    },
  },
  model: {
    slug: {
      jsonSchema: {
        title: "Prompt name",
        type: "string",
      },
      uiSchema: {},
    },
    variants: [
      {
        config: {
          jsonSchema: { type: "object" },
          uiSchema: {},
        },
        mode: {
          kind: "fetch",
          autoRefetch: true,
          isIncremental: false,
          minIntervalInSeconds: 30 * 60, // 30min
        },
        preview: "records",
      },
    ],
  },
};
