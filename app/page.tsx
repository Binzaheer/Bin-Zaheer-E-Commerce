'use client'

import Image from "next/image";
import { useState, useEffect, useContext } from "react";
import { useRouter } from "next/navigation";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import slide1 from "../public/Images/slide1.png";
import slide2 from "../public/Images/slide2.webp";
import slide3 from "../public/Images/slide3.jpg";
import slide4 from "../public/Images/slide4.jpg";

import { CartContext } from "./Cartprovider";

const sliderImages = [slide1, slide2, slide3, slide4];

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const router = useRouter();

  const {
    addToCart
  } = useContext(CartContext);

  // FETCH PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/admin/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();

    // LOGIN / SIGNUP TOAST
    const authStatus = localStorage.getItem("authStatus");
    if (authStatus === "login") {
      toast.success("You are successfully Logged In!", {
        position: "top-left",
        autoClose: 2000,
        transition: Bounce,
        theme: "dark",
      });
    } else if (authStatus === "signup") {
      toast.success("You have successfully Signed Up!", {
        position: "top-left",
        autoClose: 2000,
        transition: Bounce,
        theme: "dark",
      });
    }
    setTimeout(() => localStorage.removeItem("authStatus"), 300);
  }, []);

  const size = products.size?.split(",")[0].trim();
const color = products.color?.split(",")[0].trim();

  // ADD TO CART HANDLER
  const handleAddToCart = (product: any) => {
  const size = product.size
    ? product.size.split(",")[0].trim()
    : "default";

  const color = product.color
    ? product.color.split(",")[0].trim()
    : "default";

  addToCart(
    product._id,
    product.title,
    product.price,
    1,
    size,        // ✅ XL
    color,       // ✅ Blue
    product.img,
    product._id
  );
};
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: true,
    pauseOnHover: true,
  };

  return (
    <>
      <ToastContainer
        position="top-left"
        autoClose={2000}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />

      {/* IMAGE SLIDER */}
      <section className="w-full flex justify-center mt-10 mb-16">
        <div className="w-[92%] max-w-7xl">
          <Slider {...sliderSettings}>
            {sliderImages.map((img, idx) => (
              <div key={idx} className="px-3">
                <div className="relative h-[320px] sm:h-[400px] md:h-[480px] lg:h-[520px] rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={img}
                    alt={`Slider ${idx + 1}`}
                    fill
                    priority={idx === 0}
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-5">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-800">
            Featured Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.length === 0 && (
              <p className="col-span-full text-center text-gray-500 text-lg">
                No products available
              </p>
            )}

            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-lg shadow hover:shadow-xl transition relative group overflow-hidden cursor-pointer"
              >
                {/* IMAGE */}
                <div
                  onClick={() => router.push(`/product/${product.slug}`)}
                  className="relative h-72 w-full cursor-pointer"
                >
                  <Image
                    src={product.img || "/Images/dummy.png"}
                    alt={product.name}
                    fill
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* INFO */}
                <div className="p-4">
                  <h3 className="text-gray-500 text-xs tracking-widest mb-1">
                    {product.category || "CATEGORY"}
                  </h3>
                  <h2 className="text-gray-900 font-semibold text-lg mb-2">
                    {product.name}
                  </h2>
                  <p className="text-gray-800 font-bold text-lg">
                    ${product.price}
                  </p>
                </div>

                {/* ACTION BUTTONS */}
                <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center space-x-4">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-white text-gray-800 px-4 py-2 rounded hover:bg-gray-100 font-semibold cursor-pointer"
                  >
                    Add to Cart
                  </button>

                  <button
                    onClick={() => router.push(`/product/${product.slug}`)}
                    className="bg-white text-gray-800 px-4 py-2 rounded hover:bg-gray-100 font-semibold cursor-pointer"
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
