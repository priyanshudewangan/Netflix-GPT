import fetch from "node-fetch";

export const getMovieIntent = async (text) => {
  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "mistral",
      prompt: `
User text: "${text}"

Extract:
- mood
- genres
- keywords

Return ONLY valid JSON.
      `,
      stream: false,
    }),
  });

  const data = await response.json();
  return data.response; // this is a STRING
};