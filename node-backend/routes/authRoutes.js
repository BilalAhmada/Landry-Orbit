const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  resetPassword,
  logoutUser, // ✅ Add logout function
} = require("../controllers/authController");

router.post("/signup", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser); // ✅ Add logout route

// ✅ Add this route for resetting password
router.post("/reset-password", resetPassword);

module.exports = router;
