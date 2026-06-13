const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    coverImage: { type: String, default: "" },
    category: {
      type: String,
      enum: [
        "Local Nigerian",
        "Street Food",
        "Continental",
        "Chinese-Nigerian",
        "Grills & BBQ",
        "Soups & Swallow",
        "Pastries & Drinks",
      ],
      required: true,
    },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    deliveryTime: { type: String, default: "30-45 min" },
    deliveryFee: { type: Number, required: true },
    minOrder: { type: Number, required: true },
    address: { type: String, required: true },
    isOpen: { type: Boolean, default: true },
    tags: [{ type: String }],
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Restaurant", restaurantSchema);
