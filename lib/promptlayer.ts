type Prompt = {
  id: string;
  prompt_name: string;
  tags: string[];
};

export type PromptResponse = {
  raw_response: {
    choices: {
      message: {
        content: string;
      };
    }[];
  };
  prompt_blueprint: {
    prompt_template: {
      messages: {
        content: {
          text: string;
        }[];
      }[];
    };
    metadata: {
      model: {
        parameters: {
          response_format: {
            type: string;
          };
        };
      };
    };
  };
};

export async function getPrompts(): Promise<Prompt[]> {
  const res = await fetch(
    "https://api.promptlayer.com/prompt-templates?per_page=500",
    {
      method: "GET",
      headers: {
        "X-API-KEY": process.env.PROMPTLAYER_API_KEY ?? "",
      },
    },
  );
  const data = await res.json();
  return data.items;
}

export async function getReleaseLabels(prompts: Prompt[]): Promise<string[]> {
  const labels: string[] = [];

  await Promise.all(
    prompts.map(async (prompt) => {
      const res = await fetch(
        `https://api.promptlayer.com/prompt-templates/${prompt.id}/labels`,
        {
          method: "GET",
          headers: {
            "X-API-KEY": process.env.PROMPTLAYER_API_KEY ?? "",
          },
        },
      );
      const data = await res.json();
      const releaseLabels = data.release_labels ?? [];
      for (const label of releaseLabels as { release_label: string }[]) {
        if (!labels.includes(label.release_label)) {
          labels.push(label.release_label);
        }
      }
    }),
  );
  return labels;
}
