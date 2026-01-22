const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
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
  payment: {
    method: String,
    amount: Number,
    timestamp: String,
    status: String,
    transactionId: String,
    cardLastFour: String,
  },
  status: {
    type: String,
    enum: ["pending", "in-progress", "ready", "delivered", "cancelled"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Order", OrderSchema);
