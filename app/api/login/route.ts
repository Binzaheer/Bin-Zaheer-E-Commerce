import { NextResponse } from "next/server";
import connectDB from "../../../middleware/mongoose";
import User from "../../../models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    // Check if user exists
    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "No User Found" },
        { status: 200 }
      );
    }

    // 🔐 Compare password with bcrypt
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json(
        { success: false, error: "Invalid Credentials" },
        { status: 200 }
      );
    }

    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email
      },
      process.env.SECRET_KEY,
      { expiresIn: "7d" } // token valid for 7 days
    );

    return NextResponse.json(
      {
        success: true,
        message: "Login Successful",
        token,
        name: user.name,
        email: user.email,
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
