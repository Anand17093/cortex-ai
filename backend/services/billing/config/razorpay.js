import Razorpay from "razorpay";
import dotenv from "dotenv";

dotenv.config();

let razorpay = null;

if (
  process.env.RAZORPAY_KEY_ID &&
  process.env.RAZORPAY_KEY_SECRET
) {
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

  console.log("✅ Razorpay initialized");
} else {
  console.warn("⚠️ Razorpay credentials not found. Billing service running without Razorpay.");
}

export default razorpay;