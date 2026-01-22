require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const orderRoutes = require("./routes/orderRoutes");
const stripeRoutes = require("./routes/stripeRoutes");
// const StripeWebhook = require("./Hooks/StripeWebhook");

connectDB();

const app = express();

// Stripe Webhook needs raw body
app.use("/api/stripe/webhook", express.raw({ type: "application/json" }));

app.use(
  cors({
    origin: "http://localhost:5173", // your frontend
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);


app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/stripe", stripeRoutes); // ✅ includes /create-session and /checkout-success
// app.use("/api/stripe/webhook", StripeWebhook); // ✅ if using webhooks

app.get("/", (req, res) => {
  res.json({ message: "Server is running and /home route is working!" });
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
