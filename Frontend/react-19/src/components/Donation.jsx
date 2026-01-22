import React from 'react';
import { Link } from 'react-router-dom';
import './Donation.css';

const Donation = () => {
  
  const handleDonateClick = () => {
    window.scrollTo(0, 0);
  };

  return (
    <div className="donation-section">
        <h1 className="headingg">Wants To Donate Some Clothes?</h1>
  <p className="subtitlee">Donate clothes to those in need.</p>
 
      <Link to="/pickup-schedule">
        <button className="donate-button" onClick={handleDonateClick}>
          Donate Now
        </button>
      </Link>
      <p className="info-text">
    Your donated clothes will be delivered to those in need through our trusted NGO partners.
    Together, we’re making a difference in lives and communities.
  </p>
    </div>
  );
};

export default Donation;
