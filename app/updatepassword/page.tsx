"use client"
import React, { useState } from "react";
import { toast, ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Page = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login again");
      return;
    }

    setLoading(true);

    const res = await fetch("/api/uppassword", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token,
        oldPassword,
        newPassword,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.success) {
      toast.success("Password updated successfully");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } else {
      toast.error(data.error || "Something went wrong");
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
      <section className="text-gray-600 body-font min-h-screen">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-col text-center w-full mb-12">
            <h1 className="sm:text-3xl text-2xl font-bold mb-4 text-sky-950">
              Here You Update Your Password
            </h1>
            <p className="lg:w-2/3 mx-auto leading-relaxed text-base">For your safety, please enter your current password first, then choose a strong new password that you haven’t used before. Make sure your new password is easy for you to remember but hard for others to guess. Once updated, your new password will be required the next time you sign in to your account.</p>
          </div>

          <div className="flex lg:w-2/3 w-full sm:flex-row flex-col mx-auto px-8 sm:space-x-4 space-y-4 sm:space-y-0 sm:px-0 items-end">

            <div className="relative flex-grow w-full">
              <label className="leading-7 text-sm text-gray-600">
                Old Password
              </label>
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="w-full bg-gray-100 rounded border border-gray-300 py-1 px-3 outline-none"
              />
            </div>

            <div className="relative flex-grow w-full">
              <label className="leading-7 text-sm text-gray-600">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-gray-100 rounded border border-gray-300 py-1 px-3 outline-none"
              />
            </div>

            <div className="relative flex-grow w-full">
              <label className="leading-7 text-sm text-gray-600">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-gray-100 rounded border border-gray-300 py-1 px-3 outline-none"
              />
            </div>

            <button
              onClick={handleUpdate}
              disabled={loading}
              className="text-white bg-sky-950 px-8 py-2 rounded hover:bg-sky-900 disabled:bg-indigo-300 cursor-pointer"
            >
              {loading ? "Updating..." : "Update"}
            </button>

          </div>
        </div>
      </section>
    </>
  );
};

export default Page;
