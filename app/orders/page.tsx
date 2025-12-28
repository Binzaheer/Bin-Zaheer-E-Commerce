"use client";
import React, { useEffect, useState } from 'react'
import { redirect } from 'next/navigation'
import Link from 'next/link';

const Page = () => {
  const [order, setorder] = useState()
  useEffect(() => {
    const fetchdata = async () => {
      const token = localStorage.getItem('token'); // <-- get token from localStorage
      if (!token) {
        redirect('/');
        return;
      }

      const res = await fetch('/api/myorders', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`, // <-- token here
        },
      });

      const data = await res.json();
      setorder(data.orders || []);
      console.log('Orders:', data);
    };

    fetchdata();
  }, []);

  return (
    <div className='container mx-auto flex-col justify-center items-center text-center py-5 min-h-screen'>
      <h1 className='font-bold text-2xl'>My Orders</h1>
      <table className="w-full text-left table-auto mt-5">
        <thead>
          <tr>
            <th className="px-4 py-2">Product Name</th>
            <th className="px-4 py-2">Email</th>
            <th className="px-4 py-2">Phone</th>
            <th className="px-4 py-2">Price</th>
            <th className="px-4 py-2">Quantity</th>
            <th className="px-4 py-2">Total</th>
            <th className="px-4 py-2">Payment</th>
            <th className="px-4 py-2">Details</th>
          </tr>
        </thead>
        {order?.map((ord) => (
          <tbody key={ord._id}>
            {ord.cartItems.map((item) => (
              <tr key={item.productId}>
                <td className="border px-4 py-2">{item.name}</td>
                <td className="border px-4 py-2">{ord.email}</td>
                <td className="border px-4 py-2">{ord.phone}</td>
                <td className="border px-4 py-2">{item.price}</td>
                <td className="border px-4 py-2">{item.qty}</td>
                <td className="border px-4 py-2">{item.price * item.qty}</td>
                <td className="border px-4 py-2">PAID</td>
                <td className="border px-4 py-2">{<Link href={`order?id=${ord._id}`}>Details</Link>}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  )
}

export default Page
