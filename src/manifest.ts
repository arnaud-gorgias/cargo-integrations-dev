import type { IntegrationManifest } from "../types";

const svg = `
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01v0a2.83 2.83 0 0 1 0-4L17 3"></path><path d="m16 2 6 6"></path><path d="M12 16H4"></path></svg>
`;

export const manifest: IntegrationManifest = {
  name: "Dummy",
  url: "https://dummyjson.com",
  icon: svg,
  description: "Dummy integration",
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
    read: {
      name: "Read",
      description: "Read an object",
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
