import { QdrantVectorStore } from "@langchain/qdrant";
import { embeddings } from "./embedding.js";

const config = () => ({
  url: process.env.QDRANT_URL,
  apiKey: process.env.QDRANT_API_KEY,
});

const qdrantIsUp = async () => {
  try {
    const { url, apiKey } = config();
    const res = await fetch(`${url.replace(/\/$/, "")}/collections`, {
      headers: { "api-key": apiKey },
      signal: AbortSignal.timeout(5000),
    });
    return res.ok;
  } catch {
    return false;
  }
};

const cosine = (a, b) => {
  let dot = 0, lengthA = 0, lengthB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    lengthA += a[i] ** 2;
    lengthB += b[i] ** 2;
  }
  return dot / (Math.sqrt(lengthA * lengthB) || 1);
};

const searchInMemory = async (docs, query, k) => {
  const [vectors, queryVector] = await Promise.all([
    embeddings.embedDocuments(docs.map((doc) => doc.pageContent)),
    embeddings.embedQuery(query),
  ]);
  return docs
    .map((doc, i) => ({ doc, score: cosine(vectors[i], queryVector) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map(({ doc }) => doc);
};

// Finds the parts of one uploaded file that best match the question. Uses
// Qdrant when it is available and searches in memory when it is not, because
// free Qdrant clusters are suspended when idle.
export const findRelevantDocs = async (docs, query, k = 5) => {
  if (!(await qdrantIsUp())) {
    console.log("Qdrant is unavailable, searching in memory");
    return searchInMemory(docs, query, k);
  }

  const collectionName = `pdf-${Date.now()}`;
  try {
    const store = await QdrantVectorStore.fromDocuments(docs, embeddings, {
      ...config(),
      collectionName,
    });
    return await store.similaritySearch(query, k);
  } finally {
    const { url, apiKey } = config();
    await fetch(`${url.replace(/\/$/, "")}/collections/${collectionName}`, {
      method: "DELETE",
      headers: { "api-key": apiKey },
    }).catch((error) => console.error("Could not delete collection:", error.message));
  }
};
