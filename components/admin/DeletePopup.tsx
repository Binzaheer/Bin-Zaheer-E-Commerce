"use client";

import Modal from "./Modal";

export default function DeletePopup({
  open,
  onClose,
  onConfirm,
  title,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
}) {
  return (
    <Modal open={open} onClose={onClose}>
      <h2 className="text-xl font-bold text-red-600 mb-2">
        Delete Product
      </h2>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        Are you sure you want to delete <b>{title}</b>?  
        This action cannot be undone.
      </p>

      <div className="flex justify-end gap-3">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="px-4 py-2 rounded bg-red-600 text-white"
        >
          Delete
        </button>
      </div>
    </Modal>
  );
}
