// models/FoodDonation.js
const mongoose = require("mongoose");

const foodDonationSchema = new mongoose.Schema({
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  foodItem: { type: String, required: true },
  quantity: { type: Number, required: true },
  expiryDate: { type: Date, required: true },
  location: { type: String, required: true },
  status: {
    type: String,
    enum: ["available", "claimed", "picked"],
    default: "available"
  },
  claimedAt: { type: Date },
  pickedAt: { type: Date }
}, { timestamps: true }); // createdAt & updatedAt auto-added

module.exports = mongoose.model("FoodDonation", foodDonationSchema);
