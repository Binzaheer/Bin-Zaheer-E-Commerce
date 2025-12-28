"use client";

import StatCard from "@/components/admin/StatCard";
import RevenueChart from "@/components/admin/RevenueChart";
import { FaShoppingCart, FaDollarSign, FaUserPlus, FaSmile } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [revenue, setRevenue] = useState(0);

  // Fetch orders & calculate revenue
  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/admin/orders");
      const data = await res.json();
      setOrders(data);

      const totalRevenue = data.reduce((acc, order) => acc + (order.amount || 0), 0);
      setRevenue(totalRevenue);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/admin/users/count"); // API jo saare users fetch kare
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchUsers();
  }, []);

  return (
    <div className="space-y-8">
      <style jsx global>{`.footer { display: none; }`}</style>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Orders"
          value={orders.length}
          sub="Since last month"
          icon={<FaShoppingCart className="text-blue-500 w-6 h-6" />}
          trend="+12%"
          trendColor="text-green-500"
        />
        <StatCard
          title="Revenue"
          value={`$${revenue.toLocaleString()}`}
          sub="This Month"
          icon={<FaDollarSign className="text-green-500 w-6 h-6" />}
          trend="+32%"
          trendColor="text-green-500"
        />
        <StatCard
          title="Total Users"
          value={users.length}
          sub="All registered users"
          icon={<FaUserPlus className="text-purple-500 w-6 h-6" />}
          trend="+12%"
          trendColor="text-green-500"
        />
        <StatCard
          title="Satisfaction"
          value="94.3%"
          sub="Customer Ratings"
          icon={<FaSmile className="text-yellow-500 w-6 h-6" />}
          trend="+5.7%"
          trendColor="text-green-500"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl bg-white dark:bg-[#020617] p-6 shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
            Revenue Overview
          </h2>
          <RevenueChart />
        </div>

        <div className="rounded-xl bg-white dark:bg-[#020617] p-6 shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
            Orders Statistics
          </h2>
          <div className="flex items-center justify-center h-64 text-gray-400 dark:text-gray-500">
            Donut Chart Placeholder
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="rounded-xl bg-white dark:bg-[#020617] p-6 shadow hover:shadow-lg transition">
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {orders.slice(0, 5).map((order) => (
                <tr key={order._id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">{order.orderId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{order.customerName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${order.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">${order.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Users Table */}
      
    </div>
  );
}
