import { NextResponse } from "next/server";
import connectDB from "../../../middleware/mongoose";
import User from "../../../models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  try {
    await connectDB();

    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: "Please provide all fields" },
        { status: 400 }
      );
    }

    // 🔐 Hash password with bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    // ---- Generate JWT token ----
    const token = jwt.sign(
      { email: user.email, id: user._id },
      process.env.SECRET_KEY,
      { expiresIn: "7d" }
    );

    return NextResponse.json(
      {
        success: true,
        message: "User created successfully",
        token
      },
      { status: 200 }
    );

  } catch (err) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
