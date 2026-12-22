import axios from "axios";
import { getModel } from "../utils/model.js";

import { uploadToS3 } from "../utils/uploadToS3.js";
import { getDownloadUrl } from "../utils/getDownloadUrl.js";
import { checkAgentLimit } from "../config/agentRateLimit.js";
import { deductCredits } from "../utils/deductCredits.js";

// The free image service allows one image every 45 seconds. With
// POLLINATIONS_API_KEY set there is no wait.
const fetchImage = async (prompt) => {
  const path = encodeURIComponent(prompt);
  const key = process.env.POLLINATIONS_API_KEY;
  const url = key
    ? `https://gen.pollinations.ai/image/${path}?model=flux`
    : `https://image.pollinations.ai/prompt/${path}`;
  const options = {
    responseType: "arraybuffer",
    timeout: 60000,
    headers: key ? { Authorization: `Bearer ${key}` } : {},
  };
  const isLimit = (error) => [402, 429].includes(error.response?.status);

  try {
    return await axios.get(url, options);
  } catch (error) {
    if (!isLimit(error)) throw error;
    await new Promise((resolve) => setTimeout(resolve, 47000));
    return axios.get(url, options);
  }
};

export const imageAgent = async (state) => {

  try {

await checkAgentLimit(
    state.userId,
    "image"
  );
 await deductCredits(

        state.userId,

        "image"

    );


    const llm =
      getModel("image");

    const promptResponse =
      await llm.invoke(`

You are an elite AI image prompt engineer.

Convert the user request into a highly detailed image generation prompt.

Requirements:

- Cinematic lighting
- Professional composition
- Ultra realistic
- High detail
- Beautiful color palette
- Sharp focus
- 8K quality
- Photorealistic
- Depth of field
- Professional photography
- Stunning visuals

Return only the image prompt.

User Request:

${state.prompt}

`);

    const enhancedPrompt =
      promptResponse.content.trim();

    const imageResponse =
      await fetchImage(enhancedPrompt);

    const imageBuffer =
      Buffer.from(
        imageResponse.data
      );

    const fileName =
      `image-${Date.now()}.png`;

    await uploadToS3(
      imageBuffer,
      fileName,
      "image/png"
    );

    const downloadUrl =
      await getDownloadUrl(
        fileName,
        24*60*60
      );

    return {

      ...state,

     response: `
# 🖼️ Image Generated Successfully

![Generated Image](${downloadUrl})

📥 [Download Image](${downloadUrl})

⏳ Link expires in 24 hours.
`

    };

  } catch (error) {

    // Credit and rate-limit errors carry a message for the user.
    if (error.data?.message) throw error;
    console.log(
      "Image Agent Error:",
      error
    );

    return {

      ...state,

      response:
        [402, 429].includes(error.response?.status)
          ? "⏳ The free image service is busy. Please try again in a minute."
          : "❌ Failed to generate image."

    };

  }

};