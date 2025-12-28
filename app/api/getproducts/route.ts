import connectDB from "@/middleware/mongoose";
import Product from "@/models/Product";

export async function GET(req: Request) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  // Fetch products → with or without category filter
  const products = category
    ? await Product.find({ category })
    : await Product.find();

  let finalProducts: any = {};

  for (let item of products) {
    const sizeArray = (item.size || "")
      .split(",")
      .map((s: string) => s.trim().toUpperCase())
      .filter(Boolean);

    const colorArray = (item.color || "")
      .split(",")
      .map((c: string) => c.trim().toLowerCase())
      .filter(Boolean);

    if (finalProducts[item.title]) {
      const existing = finalProducts[item.title];

      // merge colors
      if (item.availableqty > 0) {
        colorArray.forEach((c: string) => {
          if (!existing.color.includes(c)) {
            existing.color.push(c);
          }
        });
      }

      // merge sizes
      sizeArray.forEach((s: string) => {
        if (!existing.size.includes(s)) {
          existing.size.push(s);
        }
      });

    } else {
      // create new entry
      finalProducts[item.title] = JSON.parse(JSON.stringify(item));
      finalProducts[item.title].color = [];
      finalProducts[item.title].size = [];

      if (item.availableqty > 0) {
        finalProducts[item.title].color = colorArray;
        finalProducts[item.title].size = sizeArray;
      }
    }
  }

  return new Response(
    JSON.stringify({ products: Object.values(finalProducts) }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
}
