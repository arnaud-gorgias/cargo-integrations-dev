type Prompt = {
  id: string;
  prompt_name: string;
};

export async function getPrompts(): Promise<Prompt[]> {
  const res = await fetch(
    "https://api.promptlayer.com/api/dashboard/v2/workspaces/12214/prompt-registry-objects?per_page=500",
    {
      method: "GET",
      headers: {
        authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6ZmFsc2UsImlhdCI6MTc1MjEzOTcyMiwianRpIjoiNDZlODk0OWYtNGE4YS00MDlmLWJhNmUtOWY3ZjA3MjdlYzE3IiwidHlwZSI6ImFjY2VzcyIsInN1YiI6MTUyMjUsIm5iZiI6MTc1MjEzOTcyMiwiZXhwIjoxNzUyNzQ0NTIyfQ.fzwJeY3As0lfS957lPn0p18z7tDrh_MczCOUzURQyK4",
      },
    },
  );
  const data = await res.json();
  return data.items;
}
