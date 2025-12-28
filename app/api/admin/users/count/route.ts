// /api/admin/users.ts
import User from "../../../../../models/User";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const users = await User.find().sort({ createdAt: -1 }); // latest users pehle
    return NextResponse.json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
