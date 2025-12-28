import connectDB from "@/middleware/mongoose";
import Product from "@/models/Product";

export async function GET() {
  await connectDB();
  const products = await Product.find().sort({ createdAt: -1 });
  return Response.json(products);
}

export async function DELETE(req: Request) {
  await connectDB();
  const { id } = await req.json();

  if (!id) {
    return Response.json({ error: "Product ID required" }, { status: 400 });
  }

  await Product.findByIdAndDelete(id);
  return Response.json({ success: true });
}
