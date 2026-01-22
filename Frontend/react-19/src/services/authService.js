// src/services/authService.js
import axiosInstance from "./userService";
import axios from 'axios';

// Login
export const login = async (email, password) => {
  try {
    const response = await axiosInstance.post("/auth/login", {
      email,
      password,
    });
    // Save token and role info
    localStorage.setItem("user", JSON.stringify(response.data));
    return response.data;
  } catch (error) {
    throw error?.response?.data || error;
  }
};

export const register = async (userData) => {
  try {
    const response = await axiosInstance.post("/auth/signup", userData);
    localStorage.setItem("user", JSON.stringify(response.data));
    return response.data;
  } catch (error) {
    throw error?.response?.data || error;
  }
};
export const resetPassword = async (email, newPassword) => {
  const response = await axios.post('http://localhost:5050/auth/reset-password', { email, newPassword });
  return response.data;
};

// Logout
export const logout = async () => {
  try {
    const response = await axiosInstance.post("/auth/logout");
    return response.data;
  } catch (error) {
    throw error?.response?.data || error;
  }
};

// Get current user
export const getCurrentUser = async () => {
  try {
    const response = await axiosInstance.get("/auth/me");
    return response.data;
  } catch (error) {
    throw error?.response?.data || error;
  }
};
export const createOrder = async (orderData) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = user?.token;

  try {
    const response = await axiosInstance.post("/api/orders", orderData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw error?.response?.data || error;
  }
};
// Create Stripe Checkout Session
export const createStripeCheckoutSession = async (completeOrderData) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = user?.token;
  const userId = user?._id;

  try {
    const response = await axiosInstance.post(
      "/api/checkout/create-session",
      { completeOrderData, userId },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error?.response?.data || error;
  }
};
