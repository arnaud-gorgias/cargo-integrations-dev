import type { IntegrationManifest } from "../types";

const svg = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M2.91204 24H1.58336C1.27549 24 1.01622 23.7181 1 23.3833V7.64756C1 6.09691 2.15049 4.84581 3.57641 4.84581H5.27778C5.58565 4.84581 5.84492 4.56386 5.84492 4.22906V2.80176C5.84492 1.2511 6.99538 0 8.4213 0H19.4236C20.8495 0 22 1.2511 22 2.80176V18.6079C22 20.141 20.8495 21.3921 19.4236 21.4097H6.67132C6.55789 21.4097 6.44447 21.4449 6.34723 21.5154L3.23613 23.8943C3.13889 23.9648 3.02547 24 2.91204 24ZM6.00695 19.1718H19.3912C19.7153 19.1718 19.9583 18.9075 19.9583 18.5551V2.837C19.9583 2.5022 19.6991 2.22026 19.3912 2.22026H8.45371C8.14584 2.22026 7.88657 2.5022 7.88657 2.837V4.22906C7.88657 4.56386 8.14584 4.84581 8.45371 4.84581H16.6042C16.912 4.84581 17.1713 5.12776 17.1713 5.46256V15.9471C17.1713 16.2819 16.912 16.5639 16.6042 16.5639H6.42824C6.12038 16.5639 5.86111 16.2819 5.86111 15.9471V7.68281C5.86111 7.34801 5.60187 7.06606 5.29401 7.06606H3.62501C3.31714 7.06606 3.05788 7.34801 3.05788 7.68281V20.5463C3.05788 20.8634 3.38197 21.0396 3.60882 20.8634L5.68289 19.2775C5.78009 19.207 5.89352 19.1718 6.00695 19.1718ZM8.17825 14.326H14.8542C15 14.326 15.1296 14.2027 15.1296 14.0264V7.36565C15.1296 7.20705 15.0162 7.06606 14.8542 7.06606H8.17825C8.03241 7.06606 7.9028 7.18941 7.9028 7.36565V14.0264C7.9028 14.185 8.01622 14.326 8.17825 14.326Z" fill="currentColor"/></svg>
`;

export const manifest: IntegrationManifest = {
  name: "Gorgias",
  url: "https://gorgias.com",
  icon: svg,
  description: "Custom integrations for Gorgias",
  color: "#b6b7fd",
  autocompletes: [
    {
      slug: "listPrompts",
      params: {
        jsonSchema: {
          type: "object",
          properties: {
            promptName: {
              type: "string",
            },
          },
          required: ["promptName"],
        },
      },
    },
    {
      slug: "listReleaseLabels",
      params: {
        jsonSchema: {
          type: "object",
          properties: {
            releaseLabel: {
              type: "string",
            },
          },
          required: ["releaseLabel"],
        },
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
    promptLayerRunPrompt: {
      name: "PromptLayer - Run Prompt",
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
              params: {
                promptName: "",
              },
            },
          },
          releaseLabel: {
            "ui:widget": "IntegrationAutocompleteWidget",
            "ui:options": {
              slug: "listReleaseLabels",
              params: {
                releaseLabel: "",
              },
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
