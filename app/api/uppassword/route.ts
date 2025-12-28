import User from "../../../models/User";
import connectDB from "../../../middleware/mongoose";
import { jwtDecode } from "jwt-decode";
import { NextResponse } from "next/server";
import CryptoJS from "crypto-js";

export async function POST(req) {
  try {
    await connectDB();

    const { token, oldPassword, newPassword } = await req.json();

    if (!token || !oldPassword || !newPassword) {
      return NextResponse.json(
        { success: false, error: "Missing fields" },
        { status: 400 }
      );
    }

    const decoded = jwtDecode(token);

    const user = await User.findOne({ email: decoded.email });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    // decrypt stored password
    const bytes = CryptoJS.AES.decrypt(
      user.password,
      process.env.SECRET_KEY
    );
    const decryptedPassword = bytes.toString(CryptoJS.enc.Utf8);

    // verify old password
    if (decryptedPassword !== oldPassword) {
      return NextResponse.json(
        { success: false, error: "Invalid old password" },
        { status: 401 }
      );
    }

    // encrypt new password
    const encryptedNewPassword = CryptoJS.AES.encrypt(
      newPassword,
      process.env.SECRET_KEY
    ).toString();

    user.password = encryptedNewPassword;
    await user.save();

    return NextResponse.json(
      { success: true, message: "Password updated successfully" },
      { status: 200 }
    );

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
