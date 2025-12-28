import connectDB from "../../../middleware/mongoose";
import Product from "../../../models/Product";

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const cartData = searchParams.get("cart");

    if (!cartData) {
      return new Response(
        JSON.stringify({ valid: false, error: "No cart provided" }),
        { status: 400 }
      );
    }

    const cart = JSON.parse(cartData);
    let valid = true;

    for (const item of Object.values(cart)) {
      const product = await Product.findById(item.productId);

      console.log("Checking product:", product?.title);

      if (!product) {
        valid = false;
        break;
      }

      if (product.availableqty < item.qty) {
        valid = false;
        break;
      }

      if (Number(product.price) !== Number(item.price)) {
        valid = false;
        break;
      }
    }

    return new Response(JSON.stringify({ valid }), { status: 200 });

  } catch (error) {
    console.log("Error verifying price:", error);
    return new Response(
      JSON.stringify({ valid: false, error: "Server error" }),
      { status: 500 }
    );
  }
}
