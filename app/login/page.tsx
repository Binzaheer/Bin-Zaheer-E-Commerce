'use client'
import React, { useEffectEvent } from 'react'
import Image from "next/image";
import Link from "next/link";
import side from '../../public/Images/login.png'
import logo from '../../public/Images/logo2.png'
import { useState, useEffect } from 'react';
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { redirect, useRouter } from "next/navigation";


const Login = () => {
  useEffect(() => {
    if(localStorage.getItem('token')){
          redirect('/')
        }
  }, [])
  

  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const router = useRouter();
  const handlechange = (e) => {
    if (e.target.name === 'email') {
      setemail(e.target.value)
    }
    else if (e.target.name === 'password') {
      setpassword(e.target.value)
    }
  }

  const handlesubmit = async (e) => {
    e.preventDefault();
    const data = { email, password };

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const response = await res.json();

    if (response.success) {
      localStorage.setItem("token", response.token);
      localStorage.setItem("authStatus", "login");
      setTimeout(() => {
        router.push("/");
      }, 300);
    } else {
      toast.error(response.error, {
        position: "top-left",
        autoClose: 2000,
        theme: "dark",
        transition: Bounce,
      });
    }

    setemail("");
    setpassword("");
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
            <div className=" mb-4 mr-5">
              <Image src={logo} className='w-50' alt='LOGO'></Image>
            </div>

            <h2 className="text-3xl font-bold mb-2">Login to your account</h2>
            <p className="text-gray-300 mb-8">
              Or
              <Link className="text-indigo-400 ml-2" href="/signup">
                Signup
              </Link>
            </p>
            <form method='POST' onSubmit={handlesubmit} className="space-y-5">
              <div>
                <label className="block mb-2 text-sm">Email address</label>
                <input
                  onChange={handlechange}
                  id='email'
                  value={email}
                  name='email'
                  type="email"
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm">Password</label>
                <input
                  onChange={handlechange}
                  id='password'
                  value={password}
                  name='password'
                  type="password"
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex justify-between text-sm text-gray-300">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-indigo-500" />
                  Remember me
                </label>
                <Link href={'forgot'} className="hover:text-indigo-400">
                  Forgot password?
                </Link>
              </div>
              <button className="cursor-pointer w-full py-3 bg-indigo-600 hover:bg-indigo-700 rounded text-white font-medium">
                Login
              </button>


            </form>
          </div>
        </div>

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
  )
}

export default Login