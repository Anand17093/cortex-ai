// import redis from "../../../shared/redis/redis.js";
// import { graph } from "../graph/supervisor.graph.js";
// import { addMessage } from "../utils/memory.js";
// import axios from "axios"
import { graph } from "../graph/supervisor.graph.js";
import { addMessage } from "../utils/memory.js";
import axios from "axios";
// export const chat =
// async(req,res,next)=>{

//  try{

//   const {

//    prompt,

//    conversationId,

//    agent

// } = req.body;

// console.log(req.body)
// console.log(req.file)

// await addMessage(
//  conversationId,
//  "user",
//  prompt
// );

// await axios.post(`${process.env.CHAT_SERVICE}/save-message`,{
//   conversationId,
//   role:"user",
//   content:prompt
// })







//   const result =
//   await graph.invoke({

//    prompt,

//    conversationId,

//    userId:
//    req.headers[
//     "x-user-id"
//    ],
//    agent,
//    file:req.file

//   });


//   console.log("after res",result)

//   await addMessage(
//  conversationId,
//  "assistant",
//  result.response
// );
// await axios.post(
//  `${process.env.CHAT_SERVICE}/save-message`,
//  {
//   conversationId,
//   role:"assistant",
//   content:result.response,
//   images:result.images,
//   artifacts:
//   result.artifacts || []
//  }
// )

//   return res.json({

//  success:true,

//  answer:
//  result.response,
//  images:result.images,
//  artifacts:
//  result.artifacts || []

// });

//  }catch(error){

//   next(error)

//  }

// }
export const chat = async (req, res, next) => {

  console.log("========== AGENT REQUEST ==========");
  console.log("Headers:", req.headers);
  console.log("Body:", req.body);
  console.log("File:", req.file);

  try {

    const {
      prompt,
      conversationId,
      agent
    } = req.body;

    console.log("Before addMessage");

    await addMessage(
      conversationId,
      "user",
      prompt
    );

    console.log("After addMessage");

    console.log("Before save-message #1");

    await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {
      conversationId,
      role: "user",
      content: prompt
    });

    console.log("After save-message #1");

    console.log("Before graph.invoke");

    const result = await graph.invoke({
      prompt,
      conversationId,
      userId: req.headers["x-user-id"],
      agent,
      file: req.file
    });

    console.log("After graph.invoke", result);

    console.log("Before addMessage assistant");

    await addMessage(
      conversationId,
      "assistant",
      result.response
    );

    console.log("After addMessage assistant");

    console.log("Before save-message #2");

    await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {
      conversationId,
      role: "assistant",
      content: result.response,
      images: result.images,
      artifacts: result.artifacts || []
    });

    console.log("After save-message #2");

    return res.json({
      success: true,
      answer: result.response,
      images: result.images,
      artifacts: result.artifacts || []
    });

  } catch (error) {
    console.error("AGENT ERROR:", error);
    next(error);
  }
};