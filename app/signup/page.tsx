'use client'
import React, { useState, useEffect } from 'react'
import Image from "next/image";
import Link from "next/link";
import side from '../../public/Images/login.png'
import google from '../../public/Images/goog.png'
import git from '../../public/Images/git.png'
import logo from '../../public/Images/logo2.png'
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";

const Signup = () => {
  const router = useRouter();
  
  const [step, setStep] = useState(1); // 1 = input details, 2 = OTP
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("OTP sent to your email!", { position: "top-left", autoClose: 2000, transition: Bounce, theme: "dark" });
        setStep(2);
      } else {
        toast.error(data.error || "Failed to send OTP", { position: "top-left", autoClose: 2000, transition: Bounce, theme: "dark" });
      }
    } catch {
      toast.error("Server error", { position: "top-left", autoClose: 2000, transition: Bounce, theme: "dark" });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp, name, password }), // Pass details for signup if needed
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("authStatus", 'signup');
        setTimeout(() => router.push("/"), 700);
      } else {
        toast.error(data.error || "OTP verification failed", { position: "top-left", autoClose: 2000, transition: Bounce, theme: "dark" });
      }
    } catch {
      toast.error("Server error", { position: "top-left", autoClose: 2000, transition: Bounce, theme: "dark" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-gray-50">
        <div className="flex items-center justify-center p-10 bg-[#0F172A]">
          <div className="w-full max-w-md text-white">
            <div className="mb-4 mr-5">
              <Image src={logo} className='w-50' alt='LOGO'/>
            </div>

            <h2 className="text-3xl font-bold mb-2">{step === 1 ? "SignUp to your account" : "Verify OTP"}</h2>
            <p className="text-gray-300 mb-8">
              Or
              <Link className="text-indigo-400 ml-2" href="/login">
                Login
              </Link>
            </p>

            {step === 1 && (
              <form onSubmit={handleSendOtp} className="space-y-5">
                <div>
                  <label className="block mb-2 text-sm">Name</label>
                  <input name='name' id='name' value={name} onChange={e => setName(e.target.value)} type="text" className="w-full p-3 rounded bg-gray-800 border border-gray-700" required/>
                </div>
                <div>
                  <label className="block mb-2 text-sm">Email</label>
                  <input name='email' id='email' value={email} onChange={e => setEmail(e.target.value)} type="email" className="w-full p-3 rounded bg-gray-800 border border-gray-700" required/>
                </div>
                <div>
                  <label className="block mb-2 text-sm">Password</label>
                  <input name='password' id='password' value={password} onChange={e => setPassword(e.target.value)} type="password" className="w-full p-3 rounded bg-gray-800 border border-gray-700" required/>
                </div>

                <button className="cursor-pointer w-full py-3 bg-indigo-600 hover:bg-indigo-700 rounded text-white font-medium">
                  {loading ? "Sending OTP..." : "Send OTP"}
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div>
                  <label className="block mb-2 text-sm">Enter OTP</label>
                  <input value={otp} onChange={e => setOtp(e.target.value)} type="text" className="w-full p-3 rounded bg-gray-800 border border-gray-700" required/>
                </div>
                <button className="cursor-pointer w-full py-3 bg-indigo-600 hover:bg-indigo-700 rounded text-white font-medium">
                  {loading ? "Verifying OTP..." : "Verify OTP"}
                </button>
              </form>
            )}

          </div>
        </div>

        <div className="relative hidden lg:block">
          <Image src={side} alt="Laptop workspace" fill className="object-cover"/>
        </div>
      </div>
    </>
  )
}

export default Signup;
