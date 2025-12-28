"use client";

import { useState, useEffect } from "react";

export default function Topbar() {
  const [showMessages, setShowMessages] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [tun, setTun] = useState(null); // localStorage value state mein

  const messages = [
    { id: 1, sender: "John", text: "New comment on your post" },
    { id: 2, sender: "Sarah", text: "Meeting at 3 PM" },
    { id: 3, sender: "Admin", text: "System update completed" },
  ];

  const userOptions = ["Profile", "Settings", "Logout"];

  // Client-side effect: localStorage sirf yahan access hoga
  useEffect(() => {
    const bell = localStorage.getItem("bell");
    setTun(bell);
  }, []);

  const remove = () => {
    localStorage.removeItem("bell");
    setTun(null); // state update bhi karo
  };

  return (
    <header className="h-16 bg-white dark:bg-[#0B0F1A] shadow-md flex items-center justify-between px-6 border-b border-gray-200 dark:border-gray-700">
      {/* Search */}
      <div className="relative w-1/3">
        <input
          type="text"
          placeholder="Search something..."
          className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Messages Bell */}
        <div className="relative">
          <button
            onMouseEnter={() => { setShowMessages(true); remove(); }}
            onMouseLeave={() => setShowMessages(false)}
            className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-600 dark:text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            {tun && <span className="absolute top-1 -right-1 h-3 w-3 bg-red-500 rounded-full left-[23px]" />}
          </button>

          {/* Messages Dropdown */}
          {showMessages && (
            <div
              onMouseEnter={() => setShowMessages(true)}
              onMouseLeave={() => setShowMessages(false)}
              className="absolute right-0 w-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50"
            >
              <div className="p-2 font-semibold text-gray-700 dark:text-gray-200 border-b border-gray-200 dark:border-gray-700">
                Messages
              </div>
              <div
                  className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition"
                >
                  <p className="text-sm font-medium text-green-700 dark:text-gray-200">New Order</p>
                  <p className="text-xs text-green-500 dark:text-gray-400">Check Your Order List</p>
                </div>
              {messages.map((msg) => (
                <>
                <div
                  key={msg.id}
                  className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition"
                >
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{msg.sender}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{msg.text}</p>
                </div>
                </>
              ))}
            </div>
          )}
        </div>

        {/* User / Admin */}
        <div className="relative">
          <div
            onMouseEnter={() => setShowUserMenu(true)}
            onMouseLeave={() => setShowUserMenu(false)}
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition px-3 py-1 rounded-lg"
          >
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">
              B
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Bin Zaheer
              </span>
              <span className="text-xs text-gray-400 dark:text-gray-400">
                Administrator
              </span>
            </div>
          </div>

          {/* User Options Dropdown */}
          {showUserMenu && (
            <div
              onMouseEnter={() => setShowUserMenu(true)}
              onMouseLeave={() => setShowUserMenu(false)}
              className="absolute right-0 w-40 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50"
            >
              {userOptions.map((option, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition text-sm text-gray-700 dark:text-gray-200"
                >
                  {option}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
