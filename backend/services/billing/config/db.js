import mongoose from "mongoose";

const RETRY_MS = 5000;

// Keeps trying, so a slow or paused database at startup does not leave the
// service broken until the next restart.
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL, { serverSelectionTimeoutMS: 15000 });
    console.log("DB Connected");
  } catch (error) {
    console.error("DB connection failed, retrying:", error.message);
    setTimeout(connectDB, RETRY_MS);
  }
};

export default connectDB;
