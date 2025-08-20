import express from "express";
import { GoogleGenAI } from "@google/genai";
import fetch, { Headers } from "node-fetch";

globalThis.Headers = Headers;
globalThis.fetch = fetch;

const ai = new GoogleGenAI({ apiKey: "XXXX" });

const app = express();
app.use(express.json()); // for parsing JSON bodies


app.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Missing 'prompt' in request body" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({ text: response.text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
