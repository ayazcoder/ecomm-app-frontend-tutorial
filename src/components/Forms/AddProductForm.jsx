import React, { useState } from "react";
import Button from "../Button/Button";

const AddProductForm = ({ setShowForm }) => {
  const [formData, setFormData] = useState({
    imageSrc: "",
    name: "",
    brand: "",
    color: "#000000",
    size: "",
    type: "",
    model: "",
    category: "",
    price: "",
  });

  const [errors, setErrors] = useState({});

  // ---------------------------
  // VALIDATION LOGIC
  // ---------------------------
  const validate = () => {
    let newErrors = {};

    if (!formData.imageSrc.trim()) newErrors.imageSrc = "Image URL is required.";
    if (!formData.name.trim()) newErrors.name = "Product name is required.";
    if (!formData.brand.trim()) newErrors.brand = "Brand is required.";
    if (!formData.color.trim()) newErrors.color = "Color is required.";
    if (!formData.size.trim()) newErrors.size = "Size is required.";
    if (!formData.type.trim()) newErrors.type = "Type is required.";
    if (!formData.model.trim()) newErrors.model = "Model is required.";
    if (!formData.category.trim()) newErrors.category = "Category is required.";

    if (!formData.price.trim()) {
      newErrors.price = "Price is required.";
    } else if (isNaN(formData.price)) {
      newErrors.price = "Price must be a valid number.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // valid if no errors
  };

  // ---------------------------
  // HANDLERS
  // ---------------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    // remove error when user starts typing
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    console.log("Product Added:", formData);
    setShowForm(false);
  };

  // Input CSS for error highlighting
  const inputClass = (field) =>
    `w-full p-2 border rounded-md ${
      errors[field] ? "border-red-500" : "border-gray-300"
    }`;

  return (
    <div className="max-w-xl mx-auto my-10 p-6 bg-white rounded-2xl shadow-xl">
      <h2 className="text-2xl font-bold mb-4">Add New Product</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Image URL */}
        <div>
          <label className="block font-semibold">Image URL</label>
          <input
            type="text"
            name="imageSrc"
            value={formData.imageSrc}
            onChange={handleChange}
            className={inputClass("imageSrc")}
            placeholder="Enter image URL"
          />
          {errors.imageSrc && (
            <p className="text-red-500 text-sm">{errors.imageSrc}</p>
          )}
        </div>

        {/* Name */}
        <div>
          <label className="block font-semibold">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={inputClass("name")}
            placeholder="Product name"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>

        {/* Brand */}
        <div>
          <label className="block font-semibold">Brand</label>
          <input
            type="text"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            className={inputClass("brand")}
            placeholder="Brand name"
          />
          {errors.brand && (
            <p className="text-red-500 text-sm">{errors.brand}</p>
          )}
        </div>

        {/* Color Picker */}
        <div>
          <label className="block font-semibold mb-1">Color</label>
          <div className="flex items-center gap-4">
            <input
              type="color"
              name="color"
              value={formData.color}
              onChange={handleChange}
              className="w-12 h-10 p-1 border rounded-md cursor-pointer"
            />

            <input
              type="text"
              name="color"
              value={formData.color}
              onChange={handleChange}
              className={inputClass("color")}
              placeholder="#000000"
            />
          </div>
          {errors.color && (
            <p className="text-red-500 text-sm">{errors.color}</p>
          )}
        </div>

        {/* Size */}
        <div>
          <label className="block font-semibold">Size</label>
          <input
            type="text"
            name="size"
            value={formData.size}
            onChange={handleChange}
            className={inputClass("size")}
            placeholder='Example: 7.6" Foldable'
          />
          {errors.size && (
            <p className="text-red-500 text-sm">{errors.size}</p>
          )}
        </div>

        {/* Type */}
        <div>
          <label className="block font-semibold">Type</label>
          <input
            type="text"
            name="type"
            value={formData.type}
            onChange={handleChange}
            className={inputClass("type")}
            placeholder="Mobile, Tablet, etc."
          />
          {errors.type && (
            <p className="text-red-500 text-sm">{errors.type}</p>
          )}
        </div>

        {/* Model */}
        <div>
          <label className="block font-semibold">Model</label>
          <input
            type="text"
            name="model"
            value={formData.model}
            onChange={handleChange}
            className={inputClass("model")}
            placeholder="Model number"
          />
          {errors.model && (
            <p className="text-red-500 text-sm">{errors.model}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="block font-semibold">Category</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={inputClass("category")}
            placeholder="Smartphone, Accessory etc."
          />
          {errors.category && (
            <p className="text-red-500 text-sm">{errors.category}</p>
          )}
        </div>

        {/* Price */}
        <div>
          <label className="block font-semibold">Price</label>
          <input
            type="text"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className={inputClass("price")}
            placeholder="1799"
          />
          {errors.price && (
            <p className="text-red-500 text-sm">{errors.price}</p>
          )}
        </div>

        {/* Submit */}
        <Button
          label="Add Product"
          bgcolor="bg-[#1E293B] hover:bg-[#334155]"
          color="text-white"
          type="submit"
        />
      </form>
    </div>
  );
};

export default AddProductForm;
