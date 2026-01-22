const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authmiddleware");
const User = require("../models/User");

// Example: Get all users (admin-only)
router.get("/users", protect, admin, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
