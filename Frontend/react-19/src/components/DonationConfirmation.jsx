
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./DonationConfirmation.css";

const DonationConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    customerName,
    selectedDonations,
    donationQuantities,
    donationNote,
    finalTotal,
  } = location.state || {};

  if (!selectedDonations) {
    return <p>No donation details available.</p>;
  }

  useEffect(() => {
  }, []);

  return (
    <div className="donation-confirmation-container">
      <h1>Donation Successful!</h1>
      <p>Thank you, {customerName}, for your donation.</p>

      <div className="donation-details">
        <h2>Your Donation Details</h2>
        <ul>
          {selectedDonations.map((item) => (
            <li key={item}>
              {item}: {donationQuantities[item]} {item}
            </li>
          ))}
        </ul>

        {donationNote && <p><strong>Note:</strong> {donationNote}</p>}

        
      </div>

      <div className="back-to-home-btn">
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    </div>
  );
};

export default DonationConfirmation;
