// // import Redis from "ioredis";
// // import dotenv from "dotenv";

// // dotenv.config();

// // const redis = new Redis(process.env.REDIS_URL);

// // redis.on("connect", () => {
// //   console.log("✅ Redis Connected");
// // });




// // export default redis;

// import Redis from "ioredis";
// import dotenv from "dotenv";

// dotenv.config();

// console.log("REDIS_URL =", process.env.REDIS_URL);

// const redis = new Redis(process.env.REDIS_URL);

// console.trace("Redis client created");

// redis.on("connect", () => {
//   console.log("✅ Redis Connected");
// });

// redis.on("error", (err) => {
//   console.error("❌ Redis Error");
//   console.error(err);
// });

// export default redis;


import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL);

redis.on("connect", () => {
  console.log("✅ Redis Connected");
});

redis.on("ready", () => {
  console.log("✅ Redis Ready");
});

redis.on("error", (err) => {
  console.error("Redis Error:", err.message);
});

export default redis;