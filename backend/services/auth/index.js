import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import router from "./routes/auth.routes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

const port = process.env.AUTH_PORT || 8001;

app.get("/", (req, res) => {
  res.status(200).json({
    service: "auth",
    status: "ok",
  });
});

app.use("/", router);

app.listen(port, () => {
  connectDB();
  console.log(`auth service running on ${port}`);
});