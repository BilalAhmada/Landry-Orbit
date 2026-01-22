// const express = require("express");
// const router = express.Router();
// const Stripe = require("stripe");
// const stripe = Stripe(
//   "pk_test_51RlZJdKnxWG5ZS4LPrQwTx2YTuhqe20SYilVq5ou4O8srpWSTzDqwm8YE1COudmQES8OMxQrc48E3p3QD9Qz8ZID00DKWL46hr"
// );
// const Order = require("../models/Order");

// router.post(
//   "/webhook",
//   express.raw({ type: "application/json" }),
//   async (req, res) => {
//     const endpointSecret =
//       "pk_test_51RlZJdKnxWG5ZS4LPrQwTx2YTuhqe20SYilVq5ou4O8srpWSTzDqwm8YE1COudmQES8OMxQrc48E3p3QD9Qz8ZID00DKWL46hr";

//     const sig = req.headers["stripe-signature"];
//     let event;

//     try {
//       event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
//     } catch (err) {
//       console.error("Webhook signature verification failed:", err.message);
//       return res.sendStatus(400);
//     }

//     if (event.type === "checkout.session.completed") {
//       const session = event.data.object;
//       const completeOrderData = JSON.parse(session.metadata.orderData);
//       const userId = session.metadata.userId;

//       // Save order to DB
//       try {
//         const order = new Order({
//           ...completeOrderData,
//           user: userId,
//           payment: {
//             method: "stripe",
//             amount: completeOrderData.totalAmount,
//             status: "completed",
//             transactionId: session.payment_intent,
//             cardLastFour: "****", // You can later fetch actual details from payment_intent if needed
//             timestamp: new Date().toISOString(),
//           },
//         });

//         await order.save();
//         console.log("✅ Order saved after Stripe payment");
//       } catch (err) {
//         console.error("❌ Failed to save order after payment", err);
//       }
//     }

//     res.status(200).json({ received: true });
//   }
// );

// module.exports = router;
