'use client';

import React, { useState } from 'react';
import Image from "next/image";
import side from '../../../public/Images/login.png';
import logo from '../../../public/Images/logo2.png';
import { useParams, useRouter } from 'next/navigation';
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Page = () => {
  const { token } = useParams();
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 🔒 Strong password validation
  const isStrongPassword = (pass) => {
    return (
      pass.length >= 8 &&
      /[A-Z]/.test(pass) &&
      /[a-z]/.test(pass) &&
      /[0-9]/.test(pass)
    );
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setSuccess("");

  if (!isStrongPassword(password)) {
    return setError(
      "Password must be 8+ chars, include uppercase, lowercase & number"
    );
  }

  if (password !== confirmPassword) {
    return setError("Passwords do not match");
  }

  setLoading(true);

  try {
    // 🔹 Send token in body instead of URL
    const res = await fetch(`/api/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, newPassword: password })
    });

    const data = await res.json();

    if (!res.ok) {
       toast.info(data.message || "Invalid or expired link", {
      position: "top-left",
      autoClose: 2000,
      transition: Bounce,
      theme: "dark",
    });
    } else {
      toast.success("Password reset successful 🎉", {
      position: "top-left",
      autoClose: 2000,
      transition: Bounce,
      theme: "dark",
    });
      setTimeout(() => router.push("/login"), 2000);
    }
  } catch {
    toast.error("Server error, try again later", {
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

          <h2 className="text-3xl font-bold mb-2">Reset Password</h2>
          <p className="text-gray-300 mb-8">
            Create a new strong password
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <input
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded bg-gray-800 border border-gray-700"
              required
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-3 rounded bg-gray-800 border border-gray-700"
              required
            />

            <button
              disabled={loading}
              className="cursor-pointer w-full py-3 bg-indigo-600 hover:bg-indigo-700 rounded text-white disabled:opacity-60"
            >
              {loading ? "Updating..." : "Reset Password"}
            </button>
          </form>

          {error && <p className="mt-4 text-red-400 text-xl">{error}</p>}
          {success && <p className="mt-4 text-green-400 text-sm">{success}</p>}

        </div>
      </div>

      <div className="relative hidden lg:block">
        <Image src={side} alt="Reset Password" fill className="object-cover" />
      </div>
    </div>
    </>
  );
};

export default Page;
