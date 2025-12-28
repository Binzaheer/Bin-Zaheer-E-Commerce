"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/* ================= TYPES ================= */
interface Product {
  _id: string;
  title: string;
  slug: string;
  category: string;
  price: number;
  availableQty: number;
  img: string;
  status: "Active" | "Inactive";
}

/* ================= PAGE ================= */
export default function ViewProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  /* ================= FETCH ================= */
  const fetchProducts = async () => {
    const res = await fetch("/api/admin/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  /* ================= DELETE ================= */
  const deleteProduct = async () => {
    if (!selectedProduct) return;

    await fetch("/api/admin/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: selectedProduct._id }),
    });

    setDeleteOpen(false);
    fetchProducts();
  };

  /* ================= UPDATE ================= */
  const updateProduct = async () => {
    if (!selectedProduct) return;

    await fetch(`/api/admin/products/${selectedProduct._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: selectedProduct.title,
        category: selectedProduct.category,
        price: Number(selectedProduct.price),
        availableQty: Number(selectedProduct.availableQty),
        img: selectedProduct.img,
        status: selectedProduct.status,
      }),
    });

    setEditOpen(false);
    fetchProducts();
  };

  /* ================= FILTER ================= */
  const filteredProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Products Management</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search by title or category"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-5 w-full md:w-1/3 px-4 py-2 rounded border"
      />

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              {[
                "Image",
                "Title",
                "Category",
                "Price (Rs)",
                "Stock Qty",
                "Status",
                "Actions",
              ].map((h) => (
                <th
                  key={h}
                  className="px-6 py-3 text-left text-xs font-semibold text-gray-600"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product._id} className="border-b">
                {/* IMAGE */}
                <td className="px-6 py-4">
                  <Image
                    src={product.img}
                    alt={product.title}
                    width={55}
                    height={55}
                    className="rounded"
                  />
                </td>

                {/* TITLE */}
                <td className="px-6 py-4 font-medium">
                  {product.title}
                  <div className="text-xs text-gray-500">
                    /{product.slug}
                  </div>
                </td>

                {/* CATEGORY */}
                <td className="px-6 py-4">{product.category}</td>

                {/* PRICE */}
                <td className="px-6 py-4 font-semibold">
                  Rs {product.price}
                </td>

                {/* QTY */}
                <td className="px-6 py-4 font-semibold">
                  {product.availableQty}
                </td>

                {/* STATUS */}
                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      product.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {product.status}
                  </span>
                </td>

                {/* ACTIONS */}
                <td className="px-6 py-4 flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedProduct(product);
                      setEditOpen(true);
                    }}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-xs cursor-pointer"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      setSelectedProduct(product);
                      setDeleteOpen(true);
                    }}
                    className="px-3 py-1 bg-red-600 text-white rounded text-xs cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan={7} className="py-6 text-center text-gray-500">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ================= EDIT MODAL ================= */}
      {editOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">Edit Product</h2>

            <label className="text-sm font-medium">Title</label>
            <input
              value={selectedProduct.title}
              onChange={(e) =>
                setSelectedProduct({ ...selectedProduct, title: e.target.value })
              }
              className="w-full mb-3 px-4 py-2 rounded border"
            />

            <label className="text-sm font-medium">Category</label>
            <input
              value={selectedProduct.category}
              onChange={(e) =>
                setSelectedProduct({
                  ...selectedProduct,
                  category: e.target.value,
                })
              }
              className="w-full mb-3 px-4 py-2 rounded border"
            />

            <label className="text-sm font-medium">Price (Rs)</label>
            <input
              type="number"
              value={selectedProduct.price}
              onChange={(e) =>
                setSelectedProduct({
                  ...selectedProduct,
                  price: Number(e.target.value),
                })
              }
              className="w-full mb-3 px-4 py-2 rounded border"
            />

            <label className="text-sm font-medium">Stock Quantity</label>
            <input
              type="number"
              value={selectedProduct.availableQty}
              onChange={(e) =>
                setSelectedProduct({
                  ...selectedProduct,
                  availableQty: Number(e.target.value),
                })
              }
              className="w-full mb-3 px-4 py-2 rounded border"
            />

            <label className="text-sm font-medium">Image URL</label>
            <input
              value={selectedProduct.img}
              onChange={(e) =>
                setSelectedProduct({ ...selectedProduct, img: e.target.value })
              }
              className="w-full mb-4 px-4 py-2 rounded border"
            />

            <label className="text-sm font-medium">Status</label>
            <select
              value={selectedProduct.status}
              onChange={(e) =>
                setSelectedProduct({
                  ...selectedProduct,
                  status: e.target.value as any,
                })
              }
              className="w-full mb-4 px-4 py-2 rounded border"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditOpen(false)}
                className="px-4 py-2 bg-gray-200 rounded"
              >
                Cancel
              </button>
              <button
                onClick={updateProduct}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= DELETE MODAL ================= */}
      {deleteOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md">
            <h2 className="text-xl font-bold text-red-600 mb-2 cursor-pointer">
              Delete Product
            </h2>

            <p className="mb-6">
              Are you sure you want to delete{" "}
              <b>{selectedProduct.title}</b>?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteOpen(false)}
                className="px-4 py-2 bg-gray-200 rounded"
              >
                Cancel
              </button>
              <button
                onClick={deleteProduct}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
