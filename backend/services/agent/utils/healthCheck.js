import mongoose from "mongoose";

const CACHE_MS = 5 * 60 * 1000;
let cached;

const get = async (url, headers = {}) => {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
};

// Free lookups only, so this costs no AI credits. It also counts as activity
// for MongoDB and Qdrant, whose free plans pause when nobody uses them.
// Qdrant is optional: PDF questions are searched in memory without it.
const CHECKS = {
  mongodb: () => mongoose.connection.db.admin().ping(),
  qdrant: () =>
    get(`${process.env.QDRANT_URL.replace(/\/$/, "")}/collections`, {
      "api-key": process.env.QDRANT_API_KEY,
    }),
  groq: () =>
    get(`https://api.groq.com/openai/v1/models/${process.env.GROQ_MODEL || "openai/gpt-oss-120b"}`, {
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    }),
  gemini: () =>
    get(
      `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || "gemini-3.1-flash-lite"}`,
      { "x-goog-api-key": process.env.GOOGLE_API_KEY }
    ),
};

export const healthCheck = async () => {
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.services;

  const services = {};
  await Promise.all(
    Object.entries(CHECKS).map(async ([name, check]) => {
      try {
        await check();
        services[name] = "ok";
      } catch (error) {
        services[name] = name === "qdrant" ? "ok (using memory)" : "down";
        console.error(`HEALTH ${name}: ${String(error.message).slice(0, 200)}`);
      }
    })
  );
  // Failures are not cached, so a retry sees the recovery.
  if (Object.values(services).every((s) => s.startsWith("ok"))) cached = { at: Date.now(), services };
  return services;
};
