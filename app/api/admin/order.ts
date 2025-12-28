// /api/admin/orders.ts
import Order from "@/models/Order";
import { NextResponse } from "next/server";
import dbConnect from "../../../middleware/mongoose"; // Ensure you have a db connection util

export async function GET() {
  await dbConnect();
  const orders = await Order.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json(
    orders.map(o => ({
      _id: o._id,
      customerName: o.customerName,
      createdAt: o.createdAt,
      status: "Completed", // Optional: If you track status, use o.status
      amount: o.amount,
      orderId: o.orderId
    }))
  );
}
