import mongoose from "mongoose";

const OtpSchema = new mongoose.Schema({
  name: String,       // 👈 name add karo
  email: String,
  password: String,   // 👈 password add karo
  otp: String,
  expiresAt: Date,
});

export default mongoose.models.Otp || mongoose.model("Otp", OtpSchema);
