import { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us | Bin Zaheer E-Commerce",
  description:
    "Bin Zaheer E-Commerce is a trusted online shopping platform delivering premium quality products across Pakistan.",
};

export default function AboutPage() {
  return <AboutClient />;
}
