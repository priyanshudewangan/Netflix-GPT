import express from "express";
import cors from "cors";
import { getMovieIntent } from "./ai.js";

const app = express();

/* ✅ ADD THESE TWO LINES (BEFORE ROUTES) */
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.post("/api/intent", async (req, res) => {
  try {
    const { text } = req.body;
    console.log("➡️ User text:", text);

    const aiResponse = await getMovieIntent(text);
    console.log("🧠 AI raw:", aiResponse);

    let parsed;
    try {
      parsed = JSON.parse(aiResponse);
    } catch {
      parsed = {
        mood: "neutral",
        genres: ["Comedy"],
        keywords: [],
      };
    }

    res.json(parsed);
  } catch (err) {
    console.error("❌ AI failed:", err);
    res.json({
      mood: "neutral",
      genres: ["Comedy"],
      keywords: [],
    });
  }
});

const PORT = 5050;

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});