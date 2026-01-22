  import React from "react";
  import { Link } from "react-router-dom";
  import "./Footer.css";
  import logo from "../../src/assets/fflogo.png";
  import { FaFacebookF, FaInstagram, FaTwitter, FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";

  const Footer = () => {
    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
      <footer className="footer">
        <div className="footer-container">

          {/* Logo + Social */}
          <div className="footer-logo-social">
            <img src={logo} alt="Logo" className="footer-logo" />
            <div className="social-icons">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
              <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-nav">
            <h4>Quick Links</h4>
            <ul className="footer-nav-list">
              <li><Link to="/" onClick={scrollToTop}>Home</Link></li>
              <li><Link to="/services" onClick={scrollToTop}>Services</Link></li>
              <li><Link to="/pickup-schedule" onClick={scrollToTop}>Pickup Schedule</Link></li>
              <li><Link to="/donation" onClick={scrollToTop}>Donation</Link></li>
              <li><Link to="/live-order-status" onClick={scrollToTop}>Live Order Status</Link></li>
              <li><Link to="/login-signup" onClick={scrollToTop}>Login/Signup</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h4>Contact Us</h4>
            <p className="contact-intro">Feel free to reach out or share your feedback through any of the channels below.</p>
            <ul className="contact-info">
              <li><FaPhoneAlt /> <span>+92 307 1983618</span></li>
              <li>
                <FaWhatsapp />
                <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer">
                  &nbsp;+92 300 1234567 (WhatsApp)
                </a>
              </li>
              <li>
                <FaEnvelope />
                <a href="mailto:support@laundryorbit.com">support@laundryorbit.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Laundry Services. All rights reserved.</p>
        </div>
      </footer>
    );
  };

  export default Footer;
