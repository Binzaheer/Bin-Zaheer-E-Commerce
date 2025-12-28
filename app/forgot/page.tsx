'use client';

import React, { useEffect, useState } from 'react'
import Image from "next/image";
import Link from "next/link";
import side from '../../public/Images/login.png'
import logo from '../../public/Images/logo2.png'
import { redirect } from 'next/navigation';
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Page = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (localStorage.getItem('token')) {
      redirect('/');
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });

      const data = await res.json();

      if (!res.ok) {
        toast.info(data.message || "Something went wrong", {
      position: "top-left",
      autoClose: 2000,
      transition: Bounce,
      theme: "dark",
    });
      } else {
        toast.info("Password reset link sent to your email", {
      position: "top-left",
      autoClose: 2000,
      transition: Bounce,
      theme: "dark",
    });
        setEmail("");
      }
    } catch (err) {
       toast.error("Server error. Try again later.", {
      position: "top-left",
      autoClose: 2000,
      transition: Bounce,
      theme: "dark",
    });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <ToastContainer
        position="top-left"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
    
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-gray-50">
      <div className="flex items-center justify-center p-10 bg-[#0F172A]">
        <div className="w-full max-w-md text-white">
          
          <div className="mb-6">
            <Image src={logo} alt="Logo" className="w-40" />
          </div>

          <h2 className="text-3xl font-bold mb-2">Forgot your password?</h2>
          <p className="text-gray-300 mb-8">
            Enter your email to receive reset link
            <br />
            Or
            <Link className="text-indigo-400 ml-2" href="/login">
              Login
            </Link>
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-2 text-sm">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="you@example.com"
              />
            </div>

            <button
              disabled={loading}
              className="cursor-pointer w-full py-3 bg-indigo-600 hover:bg-indigo-700 rounded text-white font-medium disabled:opacity-60"
            >
              {loading ? "Sending..." : "Continue"}
            </button>
          </form>

          {/* Messages */}
          {message && (
            <p className="mt-4 text-green-400 text-sm">
              {message}
            </p>
          )}

          {error && (
            <p className="mt-4 text-red-400 text-sm">
              {error}
            </p>
          )}

        </div>
      </div>

      <div className="relative hidden lg:block">
        <Image
          src={side}
          alt="Forgot Password"
          fill
          className="object-cover"
        />
      </div>
    </div>
    </>
  );
};

export default Page;
