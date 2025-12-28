import connectDB from "@/middleware/mongoose";
import Otp from "@/models/Otp";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  try {
    await connectDB();
    const { email, otp } = await req.json();

    const record = await Otp.findOne({ email });
    if (!record) return new Response(JSON.stringify({ success: false, error: "OTP not found" }), { status: 400 });

    if (record.otp !== otp) return new Response(JSON.stringify({ success: false, error: "Invalid OTP" }), { status: 400 });
    if (record.expiresAt < new Date()) return new Response(JSON.stringify({ success: false, error: "OTP expired" }), { status: 400 });

    // Hash password
    const hashedPassword = await bcrypt.hash(record.password, 10);

    // Save permanent user
    const user = new User({
      name: record.name,
      email: record.email,
      password: hashedPassword,
    });
    console.log('name email save ho rahi hai ' + user)
    await user.save();

    // Delete OTP record
    await Otp.deleteOne({ email });

    // JWT token
    const token = jwt.sign(
      { id: user._id, name: user.name, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return new Response(JSON.stringify({ success: true, token, name: user.name, email: user.email }), { status: 200 });

  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ success: false, error: "Server error" }), { status: 500 });
  }
}
