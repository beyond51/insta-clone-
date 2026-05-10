import axios from "axios";
import React, { useState } from "react";
import { ImagePlus, Send } from "lucide-react";

const PostForm = () => {
  const [formData, setFormData] = useState({
    caption: "",
    images: [],
  });

  const [loading, setLoading] = useState(false);

  // HANDLE INPUT
  const handleInputFn = (e) => {
    const { name, value, files } = e.target;

    if (name === "images") {
      setFormData({
        ...formData,
        images: Array.from(files),
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  // HANDLE SUBMIT
  const handleSubmitFn = async (e) => {
    try {
      e.preventDefault();

      if (formData.images.length === 0) {
        return alert("Please select at least one image");
      }

      setLoading(true);

      const form = new FormData();

      form.append("caption", formData.caption);

      formData.images.forEach((file) => {
        form.append("images", file);
      });

      await axios.post(
        "http://localhost:3000/api/post/create",
        form,
        {
          withCredentials: true,
        }
      );

      // RESET FORM
      setFormData({
        caption: "",
        images: [],
      });

      alert("Post uploaded successfully 🚀");
    } catch (error) {
      console.log(error);

      alert(
        error?.response?.data?.message ||
          "Failed to upload post"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-xl rounded-3xl p-6 w-full max-w-md">
      
      {/* TITLE */}
      <h1 className="text-2xl font-bold text-gray-800 mb-5">
        Create Post 📸
      </h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmitFn}
        className="flex flex-col gap-5"
      >
        
        {/* IMAGE INPUT */}
        <label className="border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-blue-400 transition-all">
          
          <ImagePlus
            size={40}
            className="text-gray-500"
          />

          <p className="text-gray-600 text-sm text-center">
            Click to upload images
          </p>

          <input
            onChange={handleInputFn}
            name="images"
            type="file"
            multiple
            className="hidden"
          />
        </label>

        {/* IMAGE PREVIEW */}
        {formData.images.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {formData.images.map((file, index) => (
              <img
                key={index}
                src={URL.createObjectURL(file)}
                alt="preview"
                className="h-24 w-full object-cover rounded-lg"
              />
            ))}
          </div>
        )}

        {/* CAPTION */}
        <textarea
          onChange={handleInputFn}
          value={formData.caption}
          name="caption"
          rows={4}
          className="border border-gray-300 rounded-2xl p-4 resize-none outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Write a caption..."
        />

        {/* SUBMIT BUTTON */}
        <button
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all"
        >
          <Send size={18} />

          {loading ? "Uploading..." : "Share Post"}
        </button>
      </form>
    </div>
  );
};

export default PostForm;