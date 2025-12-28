"use client";
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation'
import React, { useEffect } from 'react'

const Myaccount = () => {
    useEffect(() => {
          if(!localStorage.getItem('token')){
                    redirect('/')
                  }
        }, [])
  return (
   <>
   <section className="text-gray-600 body-font">
  <div className="container px-5 py-13 mx-auto">
    <div className="flex flex-col text-center w-full mb-20">
      <h1 className="sm:text-3xl text-2xl title-font mb-4 font-bold text-gray-900">Your Profile</h1>
      <p className="lg:w-2/3 mx-auto leading-relaxed text-base">Manage your profile details, preferences, and personal information in one place. Update your account settings, review your activity, and keep everything organized for a smooth and personalized experience.</p>
    </div>
    <div className="flex flex-wrap -m-4">
      <div className="lg:w-1/3 sm:w-1/2 p-4">
      <Link href="/updatepassword">
        <div className="flex relative">
          <img alt="gallery" className="absolute inset-0 w-full h-full object-cover object-center"   src="../../Images/pass.jpg"/>
          <div className="cursor-pointer px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 className="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1">Login & Security</h2>
            <h1 className="title-font text-lg font-medium text-gray-900 mb-3">Update Login & Security</h1>
            <p className="leading-relaxed">Manage your login details, security settings, and keep your account protected.</p>
          </div>
        </div>
        </Link>
      </div>
      <div className="lg:w-1/3 sm:w-1/2 p-4">
      <Link href="/address">
        <div className="flex relative">
          <img alt="gallery" className="cursor-pointer absolute inset-0 w-full h-full object-cover object-center" src="../../Images/add.webp"/>
          <div className="cursor-pointer px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 className="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1">Your Addresses</h2>
            <h1 className="title-font text-lg font-medium text-gray-900 mb-3">Update Your Addresses</h1>
            <p className="leading-relaxed">Manage your saved addresses and keep your delivery information up to date.</p>
          </div>
        </div>
        </Link>
      </div>
      <div className="lg:w-1/3 sm:w-1/2 p-4">
      
        <div className="flex relative">
          <img alt="gallery" className="absolute inset-0 w-full h-full object-cover object-center" src="https://m.media-amazon.com/images/I/91t16+g29KL._AC_SY300_SX300_QL70_FMwebp_.jpg"/>
          <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 className="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1">THE SUBTITLE</h2>
            <h1 className="title-font text-lg font-medium text-gray-900 mb-3">The 400 Blows</h1>
            <p className="leading-relaxed">Photo booth fam kinfolk cold-pressed sriracha leggings jianbing microdosing tousled waistcoat.</p>
          </div>
        </div>
      </div>
      <div className="lg:w-1/3 sm:w-1/2 p-4">
        <div className="flex relative">
          <img alt="gallery" className="absolute inset-0 w-full h-full object-cover object-center" src="https://m.media-amazon.com/images/I/91t16+g29KL._AC_SY300_SX300_QL70_FMwebp_.jpg"/>
          <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 className="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1">THE SUBTITLE</h2>
            <h1 className="title-font text-lg font-medium text-gray-900 mb-3">Neptune</h1>
            <p className="leading-relaxed">Photo booth fam kinfolk cold-pressed sriracha leggings jianbing microdosing tousled waistcoat.</p>
          </div>
        </div>
      </div>
      <div className="lg:w-1/3 sm:w-1/2 p-4">
        <div className="flex relative">
          <img alt="gallery" className="absolute inset-0 w-full h-full object-cover object-center" src="https://m.media-amazon.com/images/I/91t16+g29KL._AC_SY300_SX300_QL70_FMwebp_.jpg"/>
          <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 className="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1">THE SUBTITLE</h2>
            <h1 className="title-font text-lg font-medium text-gray-900 mb-3">Holden Caulfield</h1>
            <p className="leading-relaxed">Photo booth fam kinfolk cold-pressed sriracha leggings jianbing microdosing tousled waistcoat.</p>
          </div>
        </div>
      </div>
      <div className="lg:w-1/3 sm:w-1/2 p-4">
        <div className="flex relative">
          <img alt="gallery" className="absolute inset-0 w-full h-full object-cover object-center" src="https://m.media-amazon.com/images/I/91t16+g29KL._AC_SY300_SX300_QL70_FMwebp_.jpg"/>
          <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 className="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1">THE SUBTITLE</h2>
            <h1 className="title-font text-lg font-medium text-gray-900 mb-3">Alper Kamu</h1>
            <p className="leading-relaxed">Photo booth fam kinfolk cold-pressed sriracha leggings jianbing microdosing tousled waistcoat.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
   </>
  )
}

export default Myaccount