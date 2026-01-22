const Order = require("../models/Order");
const TempOrder = require("../models/TempOrder");

// Create a new order (for logged-in user)
const createOrder = async (req, res) => {
  try {
    const orderData = req.body;

    const newOrder = new Order({
      ...orderData,
      user: req.user._id,
    });

    const savedOrder = await newOrder.save();
    res
      .status(201)
      .json({ message: "Order created successfully", order: savedOrder });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ message: "Failed to create order", error });
  }
};

// Get all orders (for admin)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email");
    res.status(200).json(orders);
  } catch (error) {
    console.error("Fetch orders error:", error);
    res.status(500).json({ message: "Failed to fetch orders", error });
  }
};

// Get latest order status (user)
const getLatestOrderStatus = async (req, res) => {
  try {
    const latestOrder = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    if (!latestOrder) {
      return res.status(404).json({ message: "No current orders found" });
    }

    res.status(200).json(latestOrder);
  } catch (error) {
    console.error("Error fetching latest order:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Admin update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    res
      .status(200)
      .json({ message: "Order status updated", order: updatedOrder });
  } catch (error) {
    console.error("Update order status error:", error);
    res.status(500).json({ message: "Failed to update order status" });
  }
};

// Get unique customers from orders
const getCustomersFromOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email");

    const customerMap = new Map();

    orders.forEach((order) => {
      const userId = order.user?._id?.toString();
      if (userId && !customerMap.has(userId)) {
        customerMap.set(userId, {
          _id: order.user._id,
          name: order.user.name,
          email: order.user.email,
        });
      }
    });

    const customers = Array.from(customerMap.values());
    res.json(customers);
  } catch (error) {
    console.error("Error fetching customers:", error);
    res.status(500).json({ message: "Server error" });
  }
};
// Get orders of the currently logged-in user
const getMyOrders = async (req, res) => {
  try {
    const userId = req.user._id;
    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching user's orders:", error);
    res.status(500).json({ message: "Failed to fetch user's orders" });
  }
};


// ✅ Export everything
module.exports = {
  createOrder,
  getAllOrders,
  getLatestOrderStatus,
  updateOrderStatus,
  getCustomersFromOrders,
  getMyOrders,
};
