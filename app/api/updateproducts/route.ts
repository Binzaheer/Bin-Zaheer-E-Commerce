import { NextResponse } from "next/server";
import connectDB from "@/middleware/mongoose";
import Product from "@/models/Product";

export async function POST(req) {
  await connectDB();

  try {
    const body = await req.json();

    const updates = body.map(item =>
      Product.findByIdAndUpdate(item._id, item, { new: true })
    );

    await Promise.all(updates);

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
