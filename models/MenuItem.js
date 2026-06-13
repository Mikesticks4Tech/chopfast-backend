const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema(
  {
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true },
    popular: { type: Boolean, default: false },
    spicy: { type: Boolean, default: false },
    available: { type: Boolean, default: true },
    prepTime: { type: Number, default: 20 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("MenuItem", menuItemSchema);
