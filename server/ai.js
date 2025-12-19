import fetch from "node-fetch";

export const getMovieIntent = async (text) => {
    if (!import.meta.env.VITE_ENABLE_GPT) {
    throw new Error("GPT disabled in production");
  }

  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "mistral",
      prompt: `
User text: "${text}"

Extract:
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