import "react";
import { Navigate, Outlet } from "react-router-dom";

// Optionally you can check for user details here as well
const isAuthenticated = () => {
  const userStr = localStorage.getItem("userInfo"); // make sure it's called "user"
  console.log("AuthGuard: Checking user in localStorage", userStr);
  if (!userStr) return false;

  try {
    const user = JSON.parse(userStr);
    return !!user.token;
  } catch {
    return false;
  }
};

const AuthGuard = () => {
  return isAuthenticated() ? (
    <Outlet />
  ) : (
    <Navigate to="/login-signup" replace />
  );
};

export default AuthGuard;
