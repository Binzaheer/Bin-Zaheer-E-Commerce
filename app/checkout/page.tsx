"use client"
import React, { useEffect } from 'react'
import { useContext, useState } from "react";
import { CartContext } from "../Cartprovider";
import { FaShoppingBag } from "react-icons/fa";
import { FaCirclePlus } from "react-icons/fa6";
import { FaCircleMinus } from "react-icons/fa6";
import Link from 'next/link';
import jazz from '../../public/Images/jazz.png'
import easypaisa from '../../public/Images/Easypaisa.png'
import Image from 'next/image';
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { jwtDecode } from "jwt-decode";
import { useRouter } from 'next/navigation';
import { useSearchParams } from "next/navigation";


const Checkout = () => {
  const router = useRouter()
  const {
    cart,
    subtotal,
    addToCart,
    removeFromCart,
    clearCart
  } = useContext(CartContext);
  console.log(subtotal)
  const bell = 1
  const [name, setname] = useState('')
  const [email, setEmail] = useState('')
  const [address, setaddress] = useState('')
  const [pincode, setPincode] = useState('')
  const [phone, setPhone] = useState('')
  const [disabled, setDisabled] = useState(true)

  
useEffect(() => {
  const token = localStorage.getItem("token");
  if (token) {
    fetchdata(token);
    try {
      const decoded = jwtDecode(token);
      console.log("Decoded token:", decoded);

      setEmail(decoded.email);  // <-- email auto-fill
    } catch (error) {
      console.log("Invalid token", error);
    }
  }
  
}, []);

const set = ()=>{
  localStorage.setItem('bell', bell)
}

const fetchdata = async(token)=>{
const res = await fetch('/api/getuser', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                token: localStorage.getItem('token'),
            }),
        });

        const response = await res.json();
        console.log(response)
        setname(response.user.name)
        setPincode(response.user.pincode)
        setaddress(response.user.address)
        setPhone(response.user.phone)

}


  const handleSubmit = async () => {
  const orderData = {
  userid: localStorage.getItem('token'), // user ID from context/session
  name,
  email,
  address,
  phone,
  pincode,
  paymentMethod: method,
  amount: subtotal,
  cart: Object.keys(cart).map((key) => ({
    productId: cart[key].productId,
    name: cart[key].name,
    size: cart[key].size,
    variant: cart[key].variant,
    qty: cart[key].qty,
    img: cart[key].img,
    price: cart[key].price 
  })),

  };

  const res = await fetch("/api/order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData),
  });

  const data = await res.json();
  console.log(data)
  if (data.success) {
    toast.success("Order Placed Successfully!", {
        position: "top-left",
        autoClose: 2000,
        theme: "dark",
        transition: Bounce,
      });
    setOpen(false);
    setTimeout(() => {
      router.push(`/order?id=${data.order._id}&clearCart=true`)
    }, 1300);
  } else {
    toast.error("Error: " + data.error, {
        position: "top-left",
        autoClose: 2000,
        theme: "dark",
        transition: Bounce,
      });
  }
};



  const handlechange = (e) =>{
    if(e.target.name == 'name'){
      setname(e.target.value)
    }
    else if(e.target.name == 'address'){
      setaddress(e.target.value)
    }
    else if(e.target.name == 'pincode'){
      setPincode(e.target.value)
    }
    else if(e.target.name == 'phone'){
      setPhone(e.target.value)
    }
    setTimeout(() => {
      
      if(name.length>2 && email.length>2 && address.length>2 && pincode.length>2 && phone.length>2){
        setDisabled(false)
      }else{
        setDisabled(true)
      }
    }, 100);
  }
  const [open, setOpen] = useState(false);
    const [method, setMethod] = useState("jazz");
    const [temper, settemper] = useState(false)

  const handleSecond = () => {
    setOpen(false); // close modal
    // setTimeout(() => {
    //   router.push(`/order?id=${cart._id}`)
    // }, 1300);
  };

 const check = async () => {
  if(Object.keys(cart).length === 0){
    toast.error("Your cart is empty!");
    return;
  }

  const cartString = encodeURIComponent(JSON.stringify(cart));
  const res = await fetch(`/api/verifyprice?cart=${encodeURIComponent(JSON.stringify(cart))}`, { method: "GET" });
  const data = await res.json();

  if(!data.valid){
    toast.error("Error: Product Info have been changed! Please try Agian.");
    settemper(false);
    setOpen(false);
    clearCart()
    return;
  }

  // ✅ Valid price, open modal
  settemper(true);
  setOpen(true);
};
// const firstProductId = Object.keys(order)[0]; 
// console.log('yeh shayad product ki id' + firstProductId)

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
      <div className='flex-col justify-center items-center min-h-screen'>
        <div className="flex justify-center item-center">

          <div className='font-bold text-2xl m-auto mt-5'><h1>CheckOuts</h1></div>
        </div>

        <div className="ml-10 mt-3">
          <h1 className='font-bold'>1. Delievery Details</h1>
        </div>
        <div className="flex w-[90%] justify-center item-center ml-10 mt-2">
          <div className="relative mr-4 lg:w-full xl:w-1/2 w-2/4 md:w-full text-left">
            <label htmlFor="name" className="leading-7 text-sm text-gray-600 font-bold">Name</label>
            <input type="text" onChange={handlechange} value={name} id="name" name="name" className="w-full bg-gray-100 bg-opacity-50 rounded focus:ring-2 focus:ring-indigo-200 focus:bg-transparent border border-gray-300 focus:border-indigo-500 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
          </div>
          <div className="relative mr-4 lg:w-full xl:w-1/2 w-2/4 md:w-full text-left">
            <label htmlFor="email" className="leading-7 text-sm text-gray-600 font-bold">Email</label>
            <input type="email" onChange={handlechange} value={email} id="email" name="email" readOnly className="w-full bg-gray-100 bg-opacity-50 rounded focus:ring-2 focus:ring-indigo-200 focus:bg-transparent border border-gray-300 focus:border-indigo-500 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
          </div>


        </div>
        <div className="w-[90%] justify-center item-center ml-10 mt-2">
          <label htmlFor="address" className="leading-7 text-sm text-gray-600 font-bold">You'r Address</label>
          <textarea id="address" onChange={handlechange} value={address} name="address" className="w-[96%] md:w-[99%] bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 h-15 text-base outline-none text-gray-700 py-3 px-3 resize-none leading-4 transition-colors duration-200 ease-in-out"></textarea>
        </div>
        <div className="flex w-[90%] justify-center item-center ml-10 mt-2">
          <div className=" mr-4 lg:w-full xl:w-1/2 w-2/4 md:w-full text-left">
            <label htmlFor="phone" className="leading-7 text-sm text-gray-600 font-bold">Phone</label>
            <input type="phone" onChange={handlechange} value={phone} id="phone" name="phone" className="w-full bg-gray-100 bg-opacity-50 rounded focus:ring-2 focus:ring-indigo-200 focus:bg-transparent border border-gray-300 focus:border-indigo-500 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
          </div>
          <div className=" mr-4 lg:w-full xl:w-1/2 w-2/4 md:w-full text-left">
            <label htmlFor="pincode" className="leading-7 text-sm text-gray-600 font-bold">PinCode</label>
            <input type="pincode" onChange={handlechange} value={pincode} id="pincode" name="pincode" className="w-full bg-gray-100 bg-opacity-50 rounded focus:ring-2 focus:ring-indigo-200 focus:bg-transparent border border-gray-300 focus:border-indigo-500 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
          </div>
        </div>

        <div className="ml-10 p-5 mt-5 text-center text-white sidecart w-[90%] bg-sky-950 transform transition-transform ">
          <div className="item  px-6 flex ml-2 mt-1">
          </div>
          <div className="item px-4  ml-5 mt-3 text-center flex-col">
            {Object.keys(cart).length === 0 && (
              <h2 className="text-center mt- font-bold">Your cart is empty</h2>
            )}
            {Object.keys(cart).map((k) => {
              return (
                <div key={k} className="item   flex ml-2 mt-3">
                  <li className="list-decimal font-bold mb-2">
                    <h1>{cart[k].name} ({cart[k].size} - {cart[k].variant.toUpperCase()})</h1>
                  </li>

                  <div className="count  flex ml-10">
                    <FaCircleMinus
                      className="mx-2 mt-1 cursor-pointer"
                      onClick={() => removeFromCart(k, 1)}

                    />

                    <span className="font-bold">{cart[k].qty}</span>

                    <FaCirclePlus
                      className="mx-2 mt-1 cursor-pointer"
                      onClick={() => addToCart(k, cart[k].name, cart[k].price, 1)}
                    />
                  </div>
                </div>
              );
            })}
            <p className='text-start font-bold mt-4'>SubTotal Rs: {subtotal}</p>
          </div>
        </div>
 <button onClick={check} disabled={disabled || Object.keys(cart).length === 0} className="disabled:bg-indigo-300 flex mx-auto mb-5 cursor-pointer mt-10 text-white bg-indigo-500 border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg">Pay Rs: {subtotal}</button>
      </div>

          {/* {---------------------} */}
              {/* {  POP UP DIV  } */}
          {/* {---------------------} */}

      {open && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          
          {/* --- Modal Box --- */}
          <div className="w-100 bg-white p-6 rounded-xl shadow-xl animate-fadeIn">
            <h2 className="text-lg font-semibold text-center mb-3">Select Payment Method</h2>
            <h2 className="text-lg font-bold text-end mb-3">Rs:{subtotal}</h2>
            <div>
              <Image 
        src={method === "jazz" ? jazz : easypaisa} 
        height={50} 
        alt="payment-logo"
      />

      {/* Dropdown */}
      <select
        className="my-5 p-2 border-sky-950 border outline-0 rounded"
        onChange={(e) => setMethod(e.target.value)}
      >
        <option value="jazz" className="text-red-700">JAZZCASH</option>
        <option value="easypaisa" className="text-green-700">EASYPAISA</option>
      </select>
      </div>
<div>
            <input
              type="text"
              placeholder="Enter First Name"
              className="w-full border px-3 py-2 rounded mb-4 block"
            />
            <input
              type="text"
              placeholder="Enter Last Name"
              className="w-full border px-3 py-2 rounded mb-4 block"
            />
            <input
               type="phone" onChange={handlechange} value={phone} id="phone" name="phone" 
              placeholder="Enter Your Number"
              className="w-full border px-3 py-2 rounded mb-4 block"
            />
            <input
              type="text"
              placeholder="Enter Your MPIN"
              className="w-full border px-3 py-2 rounded mb-4 block"
            />
</div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded-br-4xl rounded-tl-4xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => { handleSubmit(); handleSecond(); set()}}
                className="px-4 py-2 bg-sky-950 text-white rounded-br-4xl rounded-tl-4xl cursor-pointer"
              >
              Proceed
              </button>
            </div>
          </div>
        </div>
      )}

    </>
  )
}

export default Checkout