const Order = require("../models/Order");
const { stripe } = require("../lib/stripe");
const TempOrder = require("../models/TempOrder");

const createCheckoutSession = async (req, res) => {
  try {
    const { completeOrderData, userId } = req.body;

    const pickupCharge = 200;
    let serviceTotal =
      completeOrderData?.completeOrder?.totals?.serviceTotal || 0;
    let finalTotal = serviceTotal;

    // Check if it's a donation-only order (no services)
    const isDonationOnly = serviceTotal === 0;

    if (!isDonationOnly) {
      // Only add pickup charges for non-donation orders
      completeOrderData.completeOrder.totals.pickupCharges = pickupCharge;
      finalTotal += pickupCharge;
    } else {
      // Set pickupCharges explicitly to 0 if donation-only
      completeOrderData.completeOrder.totals.pickupCharges = 0;
    }

    // Final totals
    completeOrderData.completeOrder.totals.finalTotal = finalTotal;
    completeOrderData.totalAmount = finalTotal;

    // Save temp order
    const tempOrder = await TempOrder.create({
      user: userId,
      ...completeOrderData,
    });

    // Create line items
    const line_items =
      completeOrderData?.orderData?.selectedServices.map((item) => ({
        price_data: {
          currency: "pkr",
          product_data: {
            name: item.title,
          },
          unit_amount: item.price * 100,
        },
        quantity: item.quantity,
      })) || [];

    if (!isDonationOnly) {
      // Add pickup fee only for paid services
      line_items.push({
        price_data: {
          currency: "pkr",
          product_data: { name: "Pickup Charges" },
          unit_amount: pickupCharge * 100,
        },
        quantity: 1,
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items:
        line_items.length > 0
          ? line_items
          : [
              {
                // Add Rs.0 dummy product so Stripe works
                price_data: {
                  currency: "pkr",
                  product_data: { name: "Donation" },
                  unit_amount: 0,
                },
                quantity: 1,
              },
            ],
      metadata: {
        userId: userId.toString(),
        tempOrderId: tempOrder._id.toString(),
      },
      success_url: `http://localhost:5173/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `http://localhost:5173/payment-cancelled`,
    });

    res.status(200).json({ url: session.url });
  } catch (error) {
    console.error("Stripe Checkout Error:", error);
    res.status(500).json({
      message: "Failed to create Stripe session",
      error: error.message,
    });
  }
};

const checkoutSuccess = async (req, res) => {
  try {
    const { sessionId } = req.body;
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return res.status(400).json({ message: "Payment not completed" });
    }

    const userId = session.metadata.userId;
    const tempOrderId = session.metadata.tempOrderId;

    // 1. Fetch temp order
    const tempOrder = await TempOrder.findById(tempOrderId);
    if (!tempOrder) {
      return res.status(404).json({ message: "Temp order not found" });
    }

    // 2. Create real order
    const newOrder = new Order({
      ...tempOrder.toObject(),
      user: userId,
      stripeSessionId: sessionId,
      payment: {
        method: "card",
        amount: tempOrder.totalAmount,
        timestamp: new Date().toISOString(),
        status: "paid",
        transactionId: session.payment_intent, // optional
      },
    });

    await newOrder.save();

    // 3. Cleanup temp order
    await TempOrder.findByIdAndDelete(tempOrderId);

    return res.status(200).json({
      message: "Payment successful and order created.",
      orderId: newOrder._id,
    });
  } catch (error) {
    console.error("Checkout Success Error:", error);
    res.status(500).json({
      message: "Failed to confirm Stripe checkout",
      error: error.message,
    });
  }
};

module.exports = {
  createCheckoutSession,
  checkoutSuccess,
};
