import User from "@/models/User";
import connectDB from "@/middleware/mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export async function POST(req) {
  await connectDB();
  const { token, newPassword } = await req.json();

  if (!token) {
    return new Response(JSON.stringify({ message: "Token missing" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const user = await User.findOne({
    resetToken: token,
    resetTokenExpire: { $gt: new Date() },
  });

  if (!user) {
    return new Response(JSON.stringify({ message: "Invalid or expired token" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    jwt.verify(token, process.env.SECRET_KEY);
  } catch {
    return new Response(JSON.stringify({ message: "Invalid or expired token" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  user.password = await bcrypt.hash(newPassword, 10);
  user.resetToken = undefined;
  user.resetTokenExpire = undefined;
  await user.save();

  return new Response(JSON.stringify({ message: "Password reset successful" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

