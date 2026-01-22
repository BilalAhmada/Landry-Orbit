const express = require("express");
const router = express.Router();
const {
  createCheckoutSession,
  checkoutSuccess,
} = require("../controllers/stripeController");

// Public routes
router.post("/create-session", createCheckoutSession);
router.post("/checkout-success", checkoutSuccess);

module.exports = router;
