// src/utils/auth.js
export const getStoredUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const isAdmin = () => {
  const user = getStoredUser();
  return user?.isAdmin || false;
};

export const isLoggedIn = () => {
  const user = getStoredUser();
  return !!user?.token;
};
