"use client";

import logo from "../public/Images/logo.png"; 
import Image from "next/image";
import Link from "next/link";
import {
  FaShoppingCart,
  FaShoppingBag
} from "react-icons/fa";
import { FaCirclePlus, FaCircleMinus } from "react-icons/fa6";
import { CgProfile } from "react-icons/cg";
import LoadingBar from "react-top-loading-bar";
import React, { useRef, useState, useEffect, useContext } from "react";
import { CartContext } from "../app/Cartprovider";

const Navbar = () => {
  const {
    cart,
    subtotal,
    addToCart,
    removeFromCart,
    clearCart,
    user,
    logout,
  } = useContext(CartContext);
  const ref = useRef<HTMLDivElement | null>(null);

  const [dropdown, setDropdown] = useState(false);
  const [progress, setProgress] = useState(0);
  const [token, setToken] = useState<string | null>('');
  const [cartOpen, setCartOpen] = useState(false);

  // ✅ SAFE localStorage access
  useEffect(() => {

    setToken(localStorage.getItem("token"));
    if (Object.keys(cart).length > 0) {
      setCartOpen(true);
    }
  }, [cart]);

  const toggleCart = () => {
    if (!ref.current) return;

    if (ref.current.classList.contains("translate-x-full")) {
      ref.current.classList.remove("translate-x-full");
      ref.current.classList.add("translate-x-0");
    } else {
      ref.current.classList.remove("translate-x-0");
      ref.current.classList.add("translate-x-full");
    }
  };
  const isLoggedIn = typeof user?.value === "string" && user.value.length > 0;
  return (
    <>
      {/* ✅ Loading Bar FIXED */}
      <LoadingBar
        color="#052f4a"
        progress={progress}
        onLoaderFinished={() => setProgress(0)}
        height={3}
      />

      <header className="text-gray-600 body-font shadow-md z-50 sticky top-0 bg-gray-100">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <Link href="/" className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
            <Image src={logo} width={200} height={10} alt="Logo" />
          </Link>

          <nav className="md:mr-auto md:ml-4 md:pl-4 md:border-l md:border-gray-400 flex flex-wrap items-center text-base">
            <Link href="/tshirt" className="font-bold mr-5 text-sky-950">T-SHIRTS</Link>
            <Link href="/hoodies" className="font-bold mr-5 text-sky-950">HOODIES</Link>
            <Link href="/mugs" className="font-bold mr-5 text-sky-950">MUGS</Link>
            <Link href="/about" className="font-bold mr-5 text-sky-950">ABOUT</Link>
            <Link href="/contact" className="font-bold mr-5 text-sky-950">CONTACT</Link>
          </nav>

          <div className="flex absolute right-8">
            {/* ✅ Profile icon */}
            {isLoggedIn && (
              <CgProfile
                onMouseEnter={() => setDropdown(true)}
                onMouseLeave={() => setDropdown(false)}
                className="text-sky-950 size-8 cursor-pointer mr-4"
              />
            )}

            {/* ✅ Login warning */}
            {!token && (
              <div className="absolute top-11 right-7 bg-sky-950 py-1 px-3 rounded animate-float">
                <h1 className="font-bold text-white w-[99px]">Please Login</h1>
              </div>
            )}

            {/* ✅ Dropdown */}
            {dropdown && (
              <div
                onMouseEnter={() => setDropdown(true)}
                onMouseLeave={() => setDropdown(false)}
                className="absolute top-8 right-14 bg-sky-950 text-white p-2 rounded-md w-[130px]"
              >
                <ul>
                  <Link href="/myaccount"><li className="p-1 hover:text-blue-400">Profile</li></Link>
                  <Link href="/orders"><li className="p-1 hover:text-blue-400">Orders</li></Link>
                  <li onClick={logout} className="p-1 hover:text-blue-400 cursor-pointer">Logout</li>
                </ul>
              </div>
            )}

            {!isLoggedIn && (
              <Link href="/login">
                <button className="bg-sky-950 text-white px-5 py-1 rounded-md font-bold mr-4 cursor-pointer">
                  Login
                </button>
              </Link>
            )}

            <FaShoppingCart
              className="text-sky-950 size-8 cursor-pointer"
              onClick={toggleCart}
            />
          </div>
        </div>

        {/* ✅ CART */}
        {<div
          ref={ref}
          className={`text-white sidecart absolute top-20 right-0 w-75 h-screen bg-[#0F172A] transform transition-transform ${cartOpen  ? "translate-x-0" : "translate-x-full"
            }`}
        >
          {Object.keys(cart).length === 0 && (
            <h2 className="text-center mt-10 font-bold">Your cart is empty</h2>
          )}

          {Object.keys(cart).map((k) => (
            <div key={k} className="flex ml-8 mt-8 list-decimal">
              <li className="font-bold">
                {cart[k].name}
                {" "}
                (
                {String(cart[k].size || "")}
                {" - "}
                {String(cart[k].variant || "")}
                )
              </li>

              <div className="ml-5 flex mr-3 justify-center items-center">
                <FaCircleMinus onClick={() => removeFromCart(k, 1)} className="cursor-pointer" />
                <span className="mx-2">{cart[k].qty}</span>
                <FaCirclePlus onClick={() => addToCart(k, cart[k].name, cart[k].price, 1)} className="cursor-pointer" />
              </div>
            </div>
          ))}

          <p className="font-bold mt-4 ml-5">SubTotal Rs: {subtotal}</p>

          <div className="flex ml-5 mt-5">
            <Link href="/checkout">
              <button disabled={Object.keys(cart).length === 0} className="bg-indigo-600 px-4 py-2 rounded flex items-center mr-3 cursor-pointer">
                <FaShoppingBag className="mr-2" /> Checkout
              </button>
            </Link>
            <button disabled={Object.keys(cart).length === 0} onClick={clearCart} className="bg-indigo-600 px-4 py-2 rounded cursor-pointer">
              Clear Cart
            </button>
          </div>
        </div>}
      </header>
    </>
  );
};

export default Navbar;
