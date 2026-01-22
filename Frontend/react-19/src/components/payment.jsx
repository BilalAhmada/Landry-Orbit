import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";
import { createOrder } from "../services/authService";

// Payment Form Component
import PropTypes from "prop-types";

const PaymentForm = ({ completeOrderData, onPaymentSuccess }) => {
  // PropTypes validation
  PaymentForm.propTypes = {
    completeOrderData: PropTypes.shape({
      customerName: PropTypes.string,
      totalAmount: PropTypes.number.isRequired, // Add totalAmount validation
      // Add other properties of completeOrderData as needed
    }).isRequired,
    onPaymentSuccess: PropTypes.func.isRequired,
  };
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState(null);
  const [formData, setFormData] = useState({
    name: completeOrderData.customerName || "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsProcessing(true);
    setPaymentError(null);

    try {
      const user = JSON.parse(localStorage.getItem("user")); // key should match how you're storing it
      const userId = user?._id;
      console.log("Payment", completeOrderData);
      const response = await fetch(
        "http://localhost:5050/api/stripe/create-session",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            completeOrderData,
            userId: userId, // adjust this as needed
          }),
        }
      );

      const data = await response.json();

      if (data?.url) {
        window.location.href = data.url;
      } else {
        setPaymentError("Unable to redirect to Stripe. Try again later.");
      }
    } catch (err) {
      console.error("Stripe Checkout Error:", err);
      setPaymentError("Something went wrong during payment setup.");
    }

    setIsProcessing(false);
  };
  console.log("Complete Order Data:", completeOrderData);
  return (
    <form onSubmit={handleSubmit} className="payment-form">
      <div className="form-group">
        <label>Full Name *</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter your full name"
        />
      </div>

      <div className="form-group">
        <label>Email Address *</label>
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="Enter your email"
        />
      </div>

      <div className="form-group">
        <label>Phone Number *</label>
        <input
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          required
          placeholder="03XXXXXXXXX"
        />
      </div>

      <p>
        You’ll be redirected to Stripe’s secure page to complete your payment.
      </p>

      {paymentError && <div className="payment-error">{paymentError}</div>}

      <button type="submit" className="pay-btn" disabled={isProcessing}>
        {isProcessing
          ? "Redirecting..."
          : `Pay Rs. ${completeOrderData.totalAmount}`}
      </button>
    </form>
  );
};

// Main Payment Component
const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Extract ALL data from previous components
  const {
    selectedPlan,
    finalTotal,
    customerName,
    address,
    area,
    date,
    time,
    clothesAmount,
    geoLocation,
    orderData,
    selectedDonations,
    donationQuantities,
    donationNote,
  } = location.state || {};

  // Console log all received data
  console.log("=== PAYMENT COMPONENT DATA ===");
  console.log("Full location.state:", location.state);
  console.log("Customer Name:", customerName);
  console.log("Order Data:", orderData);
  console.log("Final Total:", finalTotal);
  console.log("Geo Location:", geoLocation);
  console.log("Selected Donations:", selectedDonations);
  console.log("================================");

  const pickupCharge = 200;

  const totalAmount =
    finalTotal !== undefined
      ? finalTotal
      : selectedPlan
      ? parseInt(selectedPlan.price.replace(/[^0-9]/g, "")) + pickupCharge
      : 0;

  const completeOrderData = {
    totalAmount,

    customerName,
    address,
    area,
    date,
    time,
    clothesAmount,
    geoLocation,

    orderData,

    selectedDonations,
    donationQuantities,
    donationNote,

    selectedPlan,

    completeOrder: {
      customer: {
        name: customerName,
        address: address,
        area: area,
        location: geoLocation,
      },
      pickup: {
        date: date,
        time: time,
        clothesAmount: clothesAmount,
      },
      services: orderData?.selectedServices || [],
      donations: {
        items: selectedDonations || [],
        quantities: donationQuantities || {},
        note: donationNote || "",
      },
      payment: {
        method: "card",
        amount: totalAmount,
        timestamp: new Date().toISOString(),
      },
      totals: {
        serviceTotal: orderData?.totalPrice || 0,
        pickupCharges: pickupCharge,
        finalTotal: totalAmount,
      },
    },
  };

  const handlePaymentSuccess = (paymentData) => {
    console.log("=== PAYMENT SUCCESSFUL - SENDING TO SUCCESS PAGE ===");
    console.log("Complete Payment Data:", paymentData);
    console.log("====================================================");

    navigate("/payment-success", {
      state: {
        ...paymentData,
        paymentSuccessful: true,
        timestamp: new Date().toISOString(),
      },
    });
  };
  console.log("complete Order data", completeOrderData);
  return (
    <div className="payment-container">
      <h2>Complete Your Payment</h2>

      {/* Display customer info if available */}
      {customerName && (
        <div className="customer-info">
          <h3>Customer Details</h3>
          <p>
            <strong>Name:</strong> {customerName}
          </p>
          <p>
            <strong>Address:</strong> {address}, {area}
          </p>
          <p>
            <strong>Pickup:</strong> {date} at {time}
          </p>
          {clothesAmount > 0 && (
            <p>
              <strong>Clothes Amount:</strong> {clothesAmount}
            </p>
          )}
        </div>
      )}

      {selectedPlan && (
        <div className="selected-plan-info">
          <h3>Subscription Plan</h3>
          <p>
            <strong>Plan:</strong> {selectedPlan.title}
          </p>
          <p>
            <strong>Price:</strong> {selectedPlan.price}
          </p>
        </div>
      )}

      {orderData && (
        <div className="selected-plan-info">
          <h3>Order Summary</h3>
          <p>
            <strong>Selected Services:</strong>
          </p>
          <ul>
            {orderData.selectedServices.map((s, i) => (
              <li key={i}>
                {s.title} - {s.quantity}x Rs. {s.price} = Rs.{" "}
                {s.price * s.quantity}
              </li>
            ))}
          </ul>
          <p>
            <strong>Subtotal:</strong> Rs. {orderData.totalPrice}
          </p>
          <p>
            <strong>Pickup Charges:</strong> Rs. 200
          </p>
        </div>
      )}

      {/* Display donations if any */}
      {selectedDonations && selectedDonations.length > 0 && (
        <div className="donation-info">
          <h3>Donation Items</h3>
          <ul>
            {selectedDonations.map((item, i) => (
              <li key={i}>
                {item} - Quantity: {donationQuantities[item] || 1}
              </li>
            ))}
          </ul>
          {donationNote && (
            <p>
              <strong>Note:</strong> {donationNote}
            </p>
          )}
        </div>
      )}

      <div className="payment-total">
        <h3>Total Amount: Rs. {totalAmount}</h3>
      </div>

      <div className="payment-section">
        <h3>Payment Method: Credit/Debit Card</h3>
        <p className="payment-description">
          Enter your card details to complete the payment securely.
        </p>

        <PaymentForm
          completeOrderData={completeOrderData}
          onPaymentSuccess={handlePaymentSuccess}
        />
      </div>
    </div>
  );
};

export default Payment;
