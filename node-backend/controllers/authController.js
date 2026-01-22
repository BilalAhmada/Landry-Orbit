const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt"); // ✅ Make sure bcrypt is imported

// Generate JWT token
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, isAdmin : user.isAdmin },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

// @desc    Register new user
// @route   POST /auth/signup
// @access  Public
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ name, email, password });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user),
      isAdmin: user.isAdmin,
    });
  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ message: err.message });
  }
};

// @desc    Login user & get token
// @route   POST /auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user),
      isAdmin: user.isAdmin,
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ NEW: Reset password function
// @route   POST /auth/reset-password
// @access  Public
// ✅ FIXED resetPassword controller
const resetPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    user.password = newPassword; // This will trigger bcrypt hash because we use .save()
    await user.save();

    res.status(200).json({ message: "Password has been reset successfully." });
  } catch (error) {
    console.error("Error resetting password:", error);
    res.status(500).json({ message: "Error resetting password." });
  }
};

const logoutUser = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(400).json({ message: "Token not provided" });
    }

    // Decode token to get expiry
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64").toString()
    );
    const expiresAt = new Date(payload.exp * 1000); // Convert from seconds to ms

    // Add token to blacklist so it can't be used again
    await TokenBlacklist.create({ token, expiresAt });

    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    console.error("Logout Error:", error);
    res.status(500).json({ message: "Error logging out" });
  }
};
// ✅ Export all controllers
module.exports = {
  registerUser,
  loginUser,
  resetPassword,
  logoutUser,
};
