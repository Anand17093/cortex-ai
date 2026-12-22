import { ChatGoogleGenerativeAI }
  from "@langchain/google-genai";
import { ChatGroq } from "@langchain/groq"
import dotenv from "dotenv"
dotenv.config()
import { ChatOpenRouter } from "@langchain/openrouter";

export const openRouter = new ChatOpenRouter({
  model: "deepseek/deepseek-chat",
  temperature: 0,
  maxTokens:2500
  // other params...
});


export const gemini =
  new ChatGoogleGenerativeAI({
    model: process.env.GEMINI_MODEL || "gemini-3.1-flash-lite",
    apiKey: process.env.GOOGLE_API_KEY
  });

// Always points at Google's current model, so it survives model retirements.
const geminiLatest = new ChatGoogleGenerativeAI({
  model: "gemini-flash-lite-latest",
  apiKey: process.env.GOOGLE_API_KEY,
});

// Groq retires models regularly. Set GROQ_MODEL to switch without a code change
// (https://console.groq.com/docs/deprecations). Gemini answers if Groq fails.
export const groqPrimary = new ChatGroq({
  model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
  reasoningEffort: "low",
  temperature: 0,
  maxTokens: undefined,
  maxRetries: 2,
  // other params...
})


const groq = groqPrimary.withFallbacks([gemini, geminiLatest]);
const coding = openRouter.withFallbacks([groqPrimary, gemini, geminiLatest]);
const vision = gemini.withFallbacks([geminiLatest]);

export const getModel =
  (agent) => {

    switch (agent) {

      case "coding":
        return coding;

      case "image":
        return groq;

      case "search":
        return groq;

      case "chat":
        return groq;
      case "vision":
        return vision;
      default:
        return groq;

    }

  }