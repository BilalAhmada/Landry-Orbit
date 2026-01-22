import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';
import logo from "../../src/assets/fflogo.png";

const Navbar = () => {
  const [menuActive, setMenuActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 50);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("userInfo"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, [location]);

  const toggleMenu = () => setMenuActive((prev) => !prev);

  const handleLinkClick = () => {
    setMenuActive(false);
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
  };

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
    navigate("/");
  };

  const getNavLinkClass = ({ isActive, to }) => (isActive && to !== '/' ? 'active-link' : '');

  const navbarClass = `navbar ${(!isHomePage || scrolled) ? 'green-bg' : 'transparent-bg'}`;

  return (
    <nav className={navbarClass}>
    <div className="logo-container">
  <NavLink to="/" onClick={handleLinkClick}>
    <img src={logo} alt="Logo" className="logo" />
  </NavLink>
</div>

      <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
        <span className="hamburger"></span>
        <span className="hamburger"></span>
        <span className="hamburger"></span>
      </button>

      <ul className={`nav-links ${menuActive ? "active" : ""}`}>
        <li><NavLink to="/" onClick={handleLinkClick}>Home</NavLink></li>
        <li><NavLink to="/services" onClick={handleLinkClick} className={getNavLinkClass}>Services</NavLink></li>
        <li><NavLink to="/pickup-schedule" onClick={handleLinkClick} className={getNavLinkClass}>Pickup Schedule</NavLink></li>
        <li><NavLink to="/live-order-status" onClick={handleLinkClick} className={getNavLinkClass}>Live Order Status</NavLink></li>

        {user ? (
          <>
            <li
              className="user-profile"
              onClick={() => navigate('/profile')}
              style={{ cursor: 'pointer' }}
            >
              <div className="user-icon">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span>{user.name}</span>
            </li>
            <li>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <NavLink to="/login-signup" onClick={handleLinkClick} className={getNavLinkClass}>
              Login/Signup
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
