"use client";

import React, { useEffect, useState, useContext } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { CartContext } from "../Cartprovider";
import { motion, AnimatePresence } from "framer-motion";

const Order = () => {
  const searchParams = useSearchParams();
  const { clearCart } = useContext(CartContext);

  const [orders, setOrders] = useState<any[]>([]);
  const [orderIndex, setOrderIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = searchParams.get("id");
    if (!userId) return;

    fetch(`/api/order/${userId}`)
      .then(res => res.json())
      .then(data => {
        setOrders(Array.isArray(data) ? data : [data]);
        setLoading(false);
      });

    if (searchParams.get("clearCart") === "true") {
      clearCart();
    }
  }, []);

  const order = orders[orderIndex];

  const nextImage = () => {
    setImageIndex(prev =>
      prev === order.cartItems.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setImageIndex(prev =>
      prev === 0 ? order.cartItems.length - 1 : prev - 1
    );
  };

  const nextOrder = () => {
    if (orderIndex < orders.length - 1) {
      setOrderIndex(prev => prev + 1);
      setImageIndex(0);
    }
  };

  if (loading) return <div className="p-20 text-center">Loading...</div>;
  if (!order) return <div className="p-20 text-center">No Orders Found</div>;

  return (
    <section className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-6xl mx-auto px-5">

        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">
            Order Details
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Order {orderIndex + 1} of {orders.length}
          </p>
        </div>

        {/* MAIN CARD */}
        <div className="bg-white rounded-xl shadow-lg p-8 flex flex-wrap gap-8">

          {/* LEFT SIDE */}
          <div className="lg:w-[48%] w-full">
            <h2 className="text-xs tracking-widest text-gray-500">
              BIN ZAHEER E-COMMERCE
            </h2>

            <h3 className="text-xl font-semibold mt-2">
              Order ID: {order.orderId}
            </h3>

            <p className="text-green-600 mt-2 font-medium">
              ✔ Order Confirmed
            </p>

            {/* TABLE */}
            <div className="mt-6">
              <div className="flex border-b pb-2 font-semibold text-sm">
                <span className="w-1/2">Product</span>
                <span className="w-1/4 text-center">Qty</span>
                <span className="w-1/4 text-right">Price</span>
              </div>

              {order.cartItems.map((item: any, i: number) => (
                <div key={i} className="flex py-3 text-sm border-b">
                  <span className="w-1/2">{item.name}</span>
                  <span className="w-1/4 text-center">{item.qty}</span>
                  <span className="w-1/4 text-right">Rs {item.price}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-6 text-lg font-bold">
              <span>Total</span>
              <span>Rs {order.amount}</span>
            </div>
          </div>

          {/* RIGHT SIDE IMAGE SLIDER */}
          <div className="lg:w-[48%] w-full relative overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center">

            <AnimatePresence mode="wait">
              <motion.div
                key={imageIndex}
                initial={{ x: 200, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -200, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full flex justify-center"
              >
                <Image
                  src={order.cartItems[imageIndex].img}
                  alt="Product"
                  width={450}
                  height={450}
                  className="object-contain rounded-lg"
                />
              </motion.div>
            </AnimatePresence>

            {/* IMAGE CONTROLS */}
            <button
              onClick={prevImage}
              className="absolute left-3 bg-black/60 text-white px-3 py-2 rounded-full"
            >
              ‹
            </button>

            <button
              onClick={nextImage}
              className="absolute right-3 bg-black/60 text-white px-3 py-2 rounded-full"
            >
              ›
            </button>
          </div>
        </div>

        {/* ORDER NAVIGATION (BOTTOM – CLEAN) */}
        {orderIndex < orders.length - 1 && (
          <div className="flex justify-end mt-8">
            <button
              onClick={nextOrder}
              className="px-6 py-3 bg-blue-800 text-white rounded-lg hover:bg-blue-600 transition"
            >
              View Next Order →
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Order;
