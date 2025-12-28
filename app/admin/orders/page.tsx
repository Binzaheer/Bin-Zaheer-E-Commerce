"use client";

import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const fetchOrders = async () => {
    const res = await fetch("/api/admin/orders");
    const data = await res.json();
    setOrders(data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = orders.filter(
    (o) =>
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.orderId.toLowerCase().includes(search.toLowerCase())
  );

  const statusColors: Record<string, string> = {
    Pending: "bg-yellow-100 text-yellow-800",
    Completed: "bg-green-100 text-green-800",
    Cancelled: "bg-red-100 text-red-800",
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100 dark:bg-[#0B0F1A]">
      <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Orders Management
      </h1>

      <input
        type="text"
        placeholder="Search by Order ID or Customer"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-5 w-full md:w-1/3 px-4 py-2 rounded border dark:bg-gray-900 dark:border-gray-700"
      />

      <div className="bg-white dark:bg-gray-900 rounded-xl shadow overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              {["Order", "Customer", "Phone", "Amount", "Status", "Date", ""].map(
                (h) => (
                  <th
                    key={h}
                    className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map((order) => (
              <>
                {/* MAIN ROW */}
                <tr
                  key={order._id}
                  className="border-b hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="px-6 py-4 font-medium">{order.orderId}</td>
                  <td className="px-6 py-4">{order.customerName}</td>
                  <td className="px-6 py-4">{order.phone}</td>
                  <td className="px-6 py-4">Rs {order.amount}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() =>
                        setExpanded(expanded === order._id ? null : order._id)
                      }
                      className="text-blue-600 text-sm font-medium cursor-pointer"
                    >
                      {expanded === order._id ? "Hide Items" : "View Items"}
                    </button>
                  </td>
                </tr>

                {/* EXPANDED PRODUCTS */}
                {expanded === order._id && (
                  <tr className="bg-gray-50 dark:bg-gray-800">
                    <td colSpan={7} className="px-6 py-4">
                      <div className="rounded-lg border dark:border-gray-700 overflow-hidden">
                        <table className="w-full text-sm">
                          <thead className="bg-gray-100 dark:bg-gray-700">
                            <tr>
                              <th className="px-4 py-2 text-left">Product</th>
                              <th className="px-4 py-2 text-center">Qty</th>
                              <th className="px-4 py-2 text-right">Price</th>
                              <th className="px-4 py-2 text-right">Subtotal</th>
                            </tr>
                          </thead>
                          <tbody>
                            {order.cartItems.map((item, i) => (
                              <tr key={i} className="border-t">
                                <td className="px-4 py-2">{item.name}</td>
                                <td className="px-4 py-2 text-center">
                                  {item.qty}
                                </td>
                                <td className="px-4 py-2 text-right">
                                  Rs {item.price}
                                </td>
                                <td className="px-4 py-2 text-right font-semibold">
                                  Rs {item.qty * item.price}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}

            {filteredOrders.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="py-6 text-center text-gray-500"
                >
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
