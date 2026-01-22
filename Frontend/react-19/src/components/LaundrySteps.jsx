import React from "react";
import "./LaundrySteps.css";
import step1 from '../../src/assets/step1.webp'
import step2 from '../../src/assets/step2.webp'
import step3 from '../../src/assets/step3.webp'
import step4 from '../../src/assets/step4.webp'
const LaundrySteps = () => {
  return (
    <div className="steps-container" id="laundry-steps">
      <h2 className="steps-title">Four Steps to Book a Laundry Service</h2>
      <div className="steps-grid">
        <div className="step">
          <img src={step1} alt="Submit Booking" />
          <p>Go through services</p>
        </div>
        <div className="step">
          <img src={step2} alt="Select Service" />
          <p>Select Service</p>
        </div>
        <div className="step">
          <img src={step3} alt="Choose Date & Time" />
          <p>Choose Pickup Date & Time</p>
        </div>
        <div className="step">
          <img src={step4} alt="Submit Request" />
          <p>Submit Request</p>
        </div>
      </div>
    </div>
  );
};

export default LaundrySteps;
