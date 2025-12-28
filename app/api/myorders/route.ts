import Order from '../../../models/Order';
import connectDB from '../../../middleware/mongoose';
import jwt from 'jsonwebtoken';

export async function GET(req: Request) {
  await connectDB();

  try {
    const authHeader = req.headers.get("Authorization") || req.headers.get("authorization");
    console.log("Auth Header:", authHeader);

    if (!authHeader) {
      return new Response(JSON.stringify({ success: false, error: "Token missing" }), { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    console.log("Token from headers:", token);
    console.log('my first token'+process.env.SECRET_KEY)

    const data = jwt.verify(token, process.env.SECRET_KEY);
    console.log("JWT data:", data);

    const orders = await Order.find({ email: data.email });
    return new Response(JSON.stringify({ success: true, orders }), { status: 200 });
  } catch (err: any) {
    console.log("Error:", err.message);
    return new Response(JSON.stringify({ success: false, error: err.message }), { status: 500 });
  }
}
