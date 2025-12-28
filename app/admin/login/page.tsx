"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import logo from "../../../public/Images/logo2.png";
import side from "../../../public/Images/login.png";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handlechange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      toast.error("Email and password required");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Login failed");
        setLoading(false);
        return;
      }

      toast.success("Login successful");
      setTimeout(() => {
        router.push("/admin");
      }, 300);
    } catch (error) {
      toast.error("Something went wrong");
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
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />

      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-gray-50">
        {/* LEFT SIDE */}
        <div className="flex items-center justify-center p-10 bg-[#0F172A]">
          <div className="w-full max-w-md text-white">
            <div className="mb-4">
              <Image src={logo} className="w-40" alt="LOGO" />
            </div>

            <h2 className="text-3xl font-bold mb-2">
              Login to your account
            </h2>

            <p className="text-gray-300 mb-8">
              Or
              <Link className="text-indigo-400 ml-2" href="/signup">
                Signup
              </Link>
            </p>

            <form onSubmit={handlesubmit} className="space-y-5">
              <div>
                <label className="block mb-2 text-sm">
                  Email address
                </label>
                <input
                  onChange={handlechange}
                  value={form.email}
                  name="email"
                  type="email"
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm">
                  Password
                </label>
                <input
                  onChange={handlechange}
                  value={form.password}
                  name="password"
                  type="password"
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="••••••••"
                />
              </div>

              <button
                disabled={loading}
                className="cursor-pointer w-full py-3 bg-indigo-600 hover:bg-indigo-700 rounded text-white font-medium disabled:opacity-50"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative hidden lg:block">
          <Image
            src={side}
            alt="Laptop workspace"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </>
  );
}
