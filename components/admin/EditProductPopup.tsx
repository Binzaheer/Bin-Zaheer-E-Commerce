"use client";

import { useState } from "react";
import Modal from "./Modal";

export default function EditProductPopup({
  open,
  onClose,
  product,
  onSave,
}: any) {
  const [form, setForm] = useState(product);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <Modal open={open} onClose={onClose}>
      <h2 className="text-xl font-bold mb-4">Edit Product</h2>

      <div className="space-y-3">
        {[
          "title",
          "price",
          "category",
          "size",
          "color",
          "availableQty",
          "img",
        ].map((field) => (
          <input
            key={field}
            name={field}
            value={form[field]}
            onChange={handleChange}
            placeholder={field}
            className="w-full px-4 py-2 rounded border dark:bg-gray-900"
          />
        ))}
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700"
        >
          Cancel
        </button>
        <button
          onClick={() => onSave(form)}
          className="px-4 py-2 rounded bg-blue-600 text-white"
        >
          Update
        </button>
      </div>
    </Modal>
  );
}
