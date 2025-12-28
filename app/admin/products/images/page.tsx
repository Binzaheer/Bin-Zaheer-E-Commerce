"use client";

import { useState } from "react";

export default function ImageUploaderPage() {
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState<number>(0);

  /* ========== HANDLE FILE SELECT ========== */
  const handleFilesChange = (files: FileList | null) => {
    if (!files) return;
    const newFiles = Array.from(files);
    setImages(prev => [...prev, ...newFiles]);
    const newPreviews = newFiles.map(file => URL.createObjectURL(file));
    setPreviews(prev => [...prev, ...newPreviews]);
  };

  /* ========== REMOVE IMAGE ========== */
  const handleRemove = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };

  /* ========== CLOUDINARY UPLOAD ========== */
  const handleUpload = async () => {
    if (images.length === 0) return;

    setUploading(true);
    setProgress(0);

    const uploadedUrls: string[] = [];

    for (let i = 0; i < images.length; i++) {
      const file = images[i];
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "YOUR_CLOUDINARY_PRESET"); // Replace with your preset

      try {
        const res = await fetch(`https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload`, { // Replace with your cloud name
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        uploadedUrls.push(data.secure_url);

        setProgress(Math.round(((i + 1) / images.length) * 100));
      } catch (err) {
        console.error("Upload error:", err);
        alert("Error uploading " + file.name);
      }
    }

    setUploading(false);
    setImages([]);
    setPreviews([]);

    alert(`Uploaded ${uploadedUrls.length} image(s) successfully!`);
    console.log("Uploaded URLs:", uploadedUrls);
  };

  return (
    <div className="p-6 bg-gray-100 dark:bg-[#0B0F1A] min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">
        Image Uploader
      </h1>

      {/* UPLOAD AREA */}
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition bg-white dark:bg-gray-900">
        <label htmlFor="fileInput" className="flex flex-col items-center justify-center w-full h-full cursor-pointer">
          <p className="text-gray-500 dark:text-gray-400 mb-2">Drag & drop images here, or click to select</p>
          <p className="text-sm text-gray-400 dark:text-gray-500">Supports multiple files</p>
        </label>
        <input
          id="fileInput"
          type="file"
          multiple
          accept="image/*"
          onChange={e => handleFilesChange(e.target.files)}
          className="hidden"
        />
      </div>

      {/* PREVIEW GRID */}
      {previews.length > 0 && (
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {previews.map((preview, idx) => (
            <div key={idx} className="relative group rounded-lg overflow-hidden shadow-lg">
              <img src={preview} alt={`preview-${idx}`} className="w-full h-32 object-cover rounded-lg" />
              <button
                onClick={() => handleRemove(idx)}
                className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* UPLOAD BUTTON + PROGRESS */}
      {images.length > 0 && (
        <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="w-full md:w-2/3 bg-gray-200 dark:bg-gray-800 rounded h-3 overflow-hidden">
            {uploading && (
              <div
                className="h-3 bg-blue-600 transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            )}
          </div>

          <button
            onClick={handleUpload}
            disabled={uploading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50"
          >
            {uploading ? `Uploading ${progress}%` : `Upload ${images.length} Image${images.length > 1 ? "s" : ""}`}
          </button>
        </div>
      )}
    </div>
  );
}
