import connectDB from "../../../../middleware/mongoose";
import Order from "../../../../models/Order";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  await connectDB();

  const url = new URL(req.url);
  const segments = url.pathname.split("/"); // ["", "api", "order", "<id>"]
  const id = segments[segments.length - 1];

  console.log("Order ID from URL:", id);

  const order = await Order.findById(id).lean();

  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });

  return NextResponse.json(order);
}
