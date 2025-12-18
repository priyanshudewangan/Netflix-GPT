export const getMovieIntent = async (text) => {
  const response = await fetch("http://localhost:5000/api/intent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  return response.json();
};