import { NextResponse } from "next/server";
import connectDB from "@/middleware/mongoose";
import Product from "@/models/Product";

export async function POST(req) {
  await connectDB();

  try {
    const body = await req.json();

    for (let i = 0; i < body.length; i++) {
      const p = new Product({
        title: body[i].title,
        slug: body[i].slug,
        desc: body[i].desc,
        img: body[i].img,
        category: body[i].category,
        size: body[i].size,
        color: body[i].color,
        prize: body[i].prize,
        availableqty: body[i].availableqty
      });

      await p.save();
    }

    return NextResponse.json({ success: "success" }, { status: 200 });

  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
