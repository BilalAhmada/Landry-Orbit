const mongoose = require("mongoose");

const TempOrderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    customerName: String,
    address: String,
    area: String,
    date: String,
    time: String,
    clothesAmount: Number,
    geoLocation: {
      lat: Number,
      lng: Number,
    },
    selectedDonations: [String],
    donationQuantities: mongoose.Schema.Types.Mixed,
    donationNote: String,
    // status: "pending", // Default status
    selectedPlan: {
      title: String,
      price: String,
    },
    orderData: {
      selectedServices: [
        {
          id: Number,
          title: String,
          price: Number,
          unit: String,
          description: String,
          quantity: Number,
        },
      ],
      totalPrice: Number,
      orderSummary: [
        {
          id: Number,
          title: String,
          price: Number,
          unit: String,
          quantity: Number,
          description: String,
        },
      ],
    },
    totalAmount: Number,

    // Optional: Auto delete after 24 hrs
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 24 * 60 * 60 * 1000),
      index: { expires: "0s" },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("TempOrder", TempOrderSchema);
