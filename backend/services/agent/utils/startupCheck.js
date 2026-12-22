import { groqPrimary, gemini, openRouter } from "./model.js";
import { uploadToS3 } from "./uploadToS3.js";
import { embeddings } from "./embedding.js";
import { searchTool } from "./tavily.js";

// Logs whether each external service works. Set STARTUP_CHECK=true to run it.
// Only error names and messages are logged, never keys.
const CHECKS = {
  "Groq (chat, ppt, pdf, search)": () => groqPrimary.invoke("Reply with OK"),
  "Gemini (image questions, backup)": () => gemini.invoke("Reply with OK"),
  "OpenRouter (coding)": () => openRouter.invoke("Reply with OK"),
  "Gemini embeddings (PDF questions)": () => embeddings.embedQuery("ok"),
  "Tavily (web search)": async () => {
    const result = await searchTool.invoke({ query: "weather in Delhi" });
    if (result?.error) throw new Error(result.error);
  },
  "AWS S3 (ppt, pdf and image downloads)": () =>
    uploadToS3(Buffer.from("ok"), "startup-check.txt", "text/plain"),
  "Pollinations (images)": async () => {
    const res = await fetch("https://image.pollinations.ai/prompt/blue%20circle?width=64&height=64");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  },
};

export const startupCheck = async () => {
  for (const [name, check] of Object.entries(CHECKS)) {
    try {
      await check();
      console.log(`CHECK ok: ${name}`);
    } catch (error) {
      console.log(`CHECK FAILED: ${name}: ${error.name}: ${String(error.message).slice(0, 200)}`);
    }
  }
};
