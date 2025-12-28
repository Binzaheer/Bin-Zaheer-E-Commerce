import React from 'react';
import mongoose from 'mongoose';
import product from '../../../models/Product';
import Order from "../../../models/Order";
import ProductClient from './ProductClient';

// Function to fetch product and generate variants
async function getProduct(slug: string) {
  // Connect to MongoDB if not connected
  if (!mongoose.connections[0].readyState) {
    await mongoose.connect(process.env.MONGO_URI!);
  }

  // Find the main product
  const decodedSlug = decodeURIComponent(slug).trim().toLowerCase();
  const Product = await product.findOne({ slug: decodedSlug });
  if (!Product) return null;

  // Ensure color and size are arrays (handle comma-separated strings)
  const colors: string[] = Array.isArray(Product.color)
    ? Product.color
    : (Product.color as string).split(',').map((c) => c.trim().toLowerCase());

  const sizes: string[] = Array.isArray(Product.size)
    ? Product.size
    : (Product.size as string).split(',').map((s) => s.trim().toUpperCase());

  // Build variants object: color -> size -> slug
  const variants: Record<string, Record<string, { slug: string }>> = {};
  colors.forEach((color) => {
    variants[color] = {};
    sizes.forEach((size) => {
      variants[color][size] = { slug: Product.slug };
    });
  });

  return {
    product: JSON.parse(JSON.stringify(Product)),
    variants: JSON.parse(JSON.stringify(variants)),
  };
}

// Type for route params
type ParamsType = { slug: string };

// Server component for the product page
export default async function Page({ params }: { params: Promise<ParamsType> },Product) {
  // Unwrap the params promise
  const unwrappedParams = await params;
  const slug = unwrappedParams.slug;

  // Fetch product and variants
  const data = await getProduct(slug);
  if (!data) return <div>Product not found</div>;

  const orders = await Order.findById(data._id);

  // Render client component
  return <> <ProductClient product={data.product} variants={data.variants} orders={orders}  />
  
  </>;
}
