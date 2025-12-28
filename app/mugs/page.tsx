import React from "react";
import Image from "next/image";
import shirt from "../../public/Images/tsh.jpeg";
import Link from "next/link";

const mugs = async () => {
  const res = await fetch("http://localhost:3000/api/getproducts?category=mugs", {
    cache: "no-store",
  });
  const p = await res.json();
  const products = p.products || [];
  const sizes = ["S", "M", "L", "XL", "XXL", "SL"];

  return (
    <section className="text-gray-600 body-font min-h-screen">
      <div className="container px-5 py-5 mx-auto">
        <div className="flex flex-wrap justify-between md:justify-center">
        {products.length === 0 && <p>Sorry! This product is out of stock, Coming Soon, Stay Tuned</p>}
          {products.map((item: any) => (
            <Link key={item._id} href={`/product/${item.slug}`}>
              <div className="text-center md:text-left w-[275px] p-4 shadow mt-3 cursor-pointer mx-5">
                <div className="h-60 rounded flex justify-center">
                  <Image
                    alt={item.title || "MUGS"}
                    src={item.img && item.img.startsWith("http") ? item.img : shirt}
                    width={200}
                    height={240}
                  />
                </div>

                <div className="mt-4">
                  <h3 className="text-sky-950 text-xs tracking-widest title-font mb-1">
                    MUGS
                  </h3>
                  <h2 className="text-sky-950 title-font text-lg">
                    {item.title || "No Title"}
                  </h2>
                  <p className="mt-1">PKR {item.prize || "1600"}</p>

                  <div className="mt-1 flex flex-wrap gap-1">
                    {sizes.map((size) => item.size.includes(size) && (
                      <span key={size} className="p-1 border border-gray-300">{size}</span>
                    ))}
                  </div>

                  <div className="mt-1 flex gap-1">
                    {["red", "yellow", "green"].map((color) =>
                      item.color.includes(color) ? (
                        <button
                          key={color}
                          className={`border-2 border-gray-300 rounded-full w-6 h-6 focus:outline-none ${
                            color === "red"
                              ? "bg-red-950"
                              : color === "yellow"
                              ? "bg-yellow-950"
                              : "bg-green-950"
                          }`}
                        ></button>
                      ) : null
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default mugs;
