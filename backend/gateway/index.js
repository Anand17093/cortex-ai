import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import proxy from "express-http-proxy";

import redis from "../shared/redis/redis.js";
import { proxyWithUser } from "./utils/proxyWithHeaders.js";
import { protect } from "./middlewares/auth.middleware.js";
import { getCurrentUser } from "./controllers/user.controller.js";

dotenv.config();

const app = express();

// Gateway MUST use Render's PORT
const port = process.env.PORT || 5000;

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      process.env.FRONTEND_URL,
    ],
    credentials: true,
  })
);

app.use("/uploads", express.static("uploads"));

app.use(helmet());
app.use(morgan("dev"));
app.use(cookieParser());
app.use(express.json());

// Service Proxies
// Only these auth routes are public. The /internal/* routes change plans and
// credits, so they must be reachable from the other services only.
const PUBLIC_AUTH_PATHS = ["/", "/login", "/logout"];
app.use("/api/auth", (req, res, next) => {
  if (PUBLIC_AUTH_PATHS.includes(req.path)) return next();
  return res.status(404).json({ message: "Not found" });
}, proxy(process.env.AUTH_SERVICE));
app.use("/api/me", protect, getCurrentUser);
app.use("/api/chat", protect, proxyWithUser(process.env.CHAT_SERVICE));
app.use("/api/agent", protect, proxyWithUser(process.env.AGENT_SERVICE));
app.use("/api/billing", protect, proxyWithUser(process.env.BILLING_SERVICE));

app.get("/", (req, res) => {
  res.status(200).json({
    service: "gateway",
    status: "ok",
  });
});

app.listen(port, () => {
  console.log(`Gateway running on ${port}`);
});