import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./PickupSchedule.css";

const PickupSchedule = () => {
  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [clothesAmount, setClothesAmount] = useState(0);
  const [geoLocation, setGeoLocation] = useState(null);
  const [showOrderSummary, setShowOrderSummary] = useState(false);
  const [selectedDonations, setSelectedDonations] = useState([]);
  const [donationQuantities, setDonationQuantities] = useState({});
  const [donationNote, setDonationNote] = useState("");
  const [errors, setErrors] = useState({});
  const [showValidationError, setShowValidationError] = useState(false);
  const [locationShared, setLocationShared] = useState(false);

  const routerLocation = useLocation();
  const navigate = useNavigate();
  const orderData = routerLocation.state?.order;

  const today = new Date().toISOString().split("T")[0];

  const handleLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGeoLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLocationShared(true);
      },
      () => {
        alert("Location access denied or unavailable.");
      }
    );
  };

  const validateFields = () => {
    const newErrors = {};
    if (!customerName) newErrors.customerName = true;
    if (!address) newErrors.address = true;
    if (!area) newErrors.area = true;
    if (!date) newErrors.date = true;
    if (!time) newErrors.time = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBookOrder = () => {
    if (!validateFields()) {
      setShowValidationError(true);
      return;
    }

    setShowValidationError(false);
    setShowOrderSummary(true);

    const pickupCharges = 0;
    const finalTotal = orderData ? orderData.totalPrice + pickupCharges : 0;

    setTimeout(() => {
      navigate("/payment", {
        state: {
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
          finalTotal,
        },
      });
    }, 1000);
  };

  const handleDonationChange = (e) => {
    const selectedOptions = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );
    setSelectedDonations(selectedOptions);
  };

  const handleDonateClick = () => {
    if (!validateFields()) {
      setShowValidationError(true);
      return;
    }

    setShowValidationError(false);

    const pickupCharges = 0;
    const finalTotal = orderData ? orderData.totalPrice + pickupCharges : 0;

    setTimeout(() => {
      navigate("/donation-confirmation", {
        state: {
          customerName,
          selectedDonations,
          donationQuantities,
          donationNote,
          finalTotal,
        },
      });
    }, 1000);
  };

  return (
    <div className="pickup-container">
      <h1>Schedule a Pickup</h1>
      <p className="subtitle">
        Fill in the details below to schedule your laundry pickup.
      </p>

      <div className="form-group">
        <label>Name:</label>
        <input
          type="text"
          className={errors.customerName ? "input-error" : ""}
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          onKeyPress={(e) => {
            const regex = /^[A-Za-z\s]+$/;
            if (!regex.test(e.key)) {
              e.preventDefault();
            }
          }}
          placeholder="Enter your name"
        />
      </div>

      <div className="form-group">
        <label>Address:</label>
        <input
          type="text"
          className={errors.address ? "input-error" : ""}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter your street address"
        />
      </div>

     <div className="form-group">
  <label>Area:</label>
  <select
    className={errors.area ? "input-error" : ""}
    value={area}
    onChange={(e) => setArea(e.target.value)}
  >
    <option value="">Select Area</option>
    <option value="Faisal Town">Faisal Town</option>
    <option value="Iqbal Town">Iqbal Town</option>
    <option value="Johar Town">Johar Town</option>
    <option value="Model Town">Model Town</option>
    <option value="DHA">DHA</option>
    <option value="Bahria Town">Bahria Town</option>
    <option value="Wapda Town">Wapda Town</option>
    <option value="Gulberg">Gulberg</option>
    <option value="Garden Town">Garden Town</option>
    <option value="Sabzazar">Sabzazar</option>
    <option value="Township">Township</option>
    <option value="Valencia Town">Valencia Town</option>
    <option value="Allama Iqbal Town">Allama Iqbal Town</option>
    <option value="Askari">Askari</option>
    <option value="Shadman">Shadman</option>
    <option value="Cantt">Cantt</option>
    <option value="Raiwind Road">Raiwind Road</option>
    <option value="Fortress Stadium">Fortress Stadium</option>
    <option value="Muslim Town">Muslim Town</option>
  </select>
</div>


      <div className="form-group">
        <label>Pickup Date:</label>
        <input
          type="date"
          className={errors.date ? "input-error" : ""}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          min={today}
        />
      </div>
      <div className="form-group">
        <label>Pickup Time:</label>
        <input
          type="time"
          className={errors.time ? "input-error" : ""}
          value={time}
          onChange={(e) => setTime(e.target.value)}
          min="09:00"
          max="17:00"
        />
        <small style={{ color: "#555" }}>
          Pickup available between 9:00 AM and 5:00 PM
        </small>
      </div>
      <div className="form-group">
        <label>Clothes Amount:</label>
        <input
          type="number"
          value={clothesAmount}
          onChange={(e) => {
            let value = parseInt(e.target.value, 10);
            if (isNaN(value) || value < 0) value = 0;
            setClothesAmount(value);
          }}
          placeholder="Enter amount of clothes"
          min="0"
        />
      </div>

      <div className="center-btn">
        <button className="location-btn" onClick={handleLocation}>
          Share My Location
        </button>
      </div>

      {geoLocation && (
        <div className="map-preview">
          <h4>Location Shared</h4>
          <iframe
            title="User Location"
            width="100%"
            height="300"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src={`https://www.google.com/maps?q=${geoLocation.lat},${geoLocation.lng}&z=15&output=embed`}
          />
        </div>
      )}

      <div className="pickup-right donation-box">
        <h2>Want to Donate?</h2>
        <p>Select the items you'd like to donate:</p>

        <div className="form-group">
          <label>Donation Items:</label>
          <select
            multiple
            value={selectedDonations}
            onChange={handleDonationChange}
          >
            <option value="Clothes">Clothes</option>
            <option value="Shoes">Shoes</option>
            <option value="Blankets">Blankets</option>
            <option value="Others">Others</option>
          </select>
        </div>

        {selectedDonations.map((item) => (
          <div key={item} className="form-group">
            <label>{item} Quantity:</label>
            <input
              type="number"
              min="1"
              value={donationQuantities[item] || 1}
              onChange={(e) =>
                setDonationQuantities({
                  ...donationQuantities,
                  [item]: parseInt(e.target.value),
                })
              }
            />
          </div>
        ))}

        <div className="form-group">
          <label>Note (Optional):</label>
          <textarea
            rows="3"
            value={donationNote}
            onChange={(e) => setDonationNote(e.target.value)}
            placeholder="Any special instructions?"
          />
        </div>
        {locationShared && (
          <div className="center-btn">
            <button className="book-order-btn" onClick={handleBookOrder}>
              {orderData ? "Book Order" : "Donate"}
            </button>
          </div>
        )}

        {showValidationError && (
          <p className="error-text">
            Please fill out all required fields before booking.
          </p>
        )}
      </div>
    </div>
  );
};

export default PickupSchedule;
