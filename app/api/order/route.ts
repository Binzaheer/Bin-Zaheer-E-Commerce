import { NextResponse } from "next/server";
import Product from "@/models/Product";
import Order from "@/models/Order";
import connectDB from "@/middleware/mongoose";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const newOrder = await Order.create({
      customerName: body.name,
      email: body.email,
      address: body.address,
      phone: body.phone,
      pincode: body.pincode,
      paymentMethod: body.paymentMethod,
      amount: body.amount,
      cartItems: body.cart,
    });

    // 🔥 STOCK UPDATE
    for (let item of Object.values(newOrder.cartItems)) {
      console.log(" item found:", item);
      const updated = await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { availableqty: - item.qty } },
        { new: true }
        
      );
      
      if (!updated) {
    console.log("❌ Product not found:", item.productId);
  }
    }

    return NextResponse.json({
      success: true,
      message: "Order created successfully",
      orderId: newOrder.orderId,
      order: newOrder,
    });

  } catch (err) {
    return NextResponse.json({
      success: false,
      error: err.message,
    });
  }
}
