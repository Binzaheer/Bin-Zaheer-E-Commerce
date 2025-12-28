import { NextResponse } from "next/server";
import connectDB from "../../../../middleware/mongoose";
import Product from "../../../../models/Product";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    await connectDB();

    const formData = await req.formData();

    const title = formData.get("title");
    const slug = formData.get("slug");
    const description = formData.get("description");
    const category = formData.get("category");
    const size = formData.get("size");
    const color = formData.get("color");
    const price = formData.get("price");
    const availableQty = formData.get("availableQty");
    const image = formData.get("image") as File;

    if (!title || !slug || !image) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = path.join(process.cwd(), "public/uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const fileName = `${Date.now()}-${image.name}`;
    fs.writeFileSync(path.join(uploadDir, fileName), buffer);

    const product = await Product.create({
      title,
      slug,
      description,
      category,
      size,
      color,
      price: Number(price),
      availableQty: Number(availableQty),
      img: `/uploads/${fileName}`,
    });

    return NextResponse.json({ success: true, product });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
