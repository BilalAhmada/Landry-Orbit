const express = require("express");
const router = express.Router();
const {
  createOrder,
  getAllOrders,
  getLatestOrderStatus,
  updateOrderStatus, // ✅ MOVE THIS TOGETHER HERE
  getMyOrders,
} = require("../controllers/orderController");

const { protect } = require("../middleware/authmiddleware");
const { getCustomersFromOrders } = require("../controllers/orderController");

// Routes
router.post("/", protect, createOrder);
router.get("/", getAllOrders);
router.get("/user/latest", protect, getLatestOrderStatus);
router.put("/admin/update-status/:orderId", updateOrderStatus);
router.get("/myorders", protect, getMyOrders);
router.get("/admin/customers", getCustomersFromOrders);
// ✅ This now works

module.exports = router;
