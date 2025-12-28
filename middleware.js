import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export function middleware(req) {
  console.log("Middleware start");

  const url = req.nextUrl.clone();
  console.log("URL:", url.pathname);

  if (url.pathname === "/admin/login") {
    console.log("On login page, skipping middleware");
    return NextResponse.next();
  }

  const token = req.cookies.get("token")?.value;
  console.log("token:", token);

  if (!token) {
    console.log("No token, redirecting to login");
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  if (!process.env.SECRET_KEY) {
    console.log("SECRET_KEY missing!");
    // Next.js middleware mein new Response ka issue ho sakta hai
    // Isliye yeh line hata ke error throw karo taake terminal mein dikhe
    throw new Error("SECRET_KEY is not defined in environment variables");
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    console.log("Decoded token:", decoded);

    if (decoded.role !== "admin") {
      console.log("Role not admin, redirecting to login");
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }

    console.log("Middleware passed");
    return NextResponse.next();
  } catch (error) {
    console.log("JWT verify error:", error.message);
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }
}

export const config = {
  matcher: ["/admin/:path*"],
  runtime: "nodejs",
};
