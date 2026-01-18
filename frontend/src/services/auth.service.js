// src/services/auth.service.js

// Simulate API delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Register user
 */
export const register = async (userData) => {
  await delay(500);

  const user = {
    id: "u_" + Date.now(),
    name: userData.name,
    phone: userData.phone,
    email: userData.email,
    address: userData.address,
    city: userData.city,
    state: userData.state,
    pincode: userData.pincode,
    role: userData.role,
    verified: false,
    premium: false,
  };

  localStorage.setItem("userData", JSON.stringify(user));
  localStorage.setItem("authPassword", userData.password); // TEMP MOCK
  localStorage.setItem("authToken", "mock_token_" + Date.now());

  return {
    success: true,
    user,
  };
};
export const login = async (phone, password) => {
  await new Promise((r) => setTimeout(r, 500));

  // TEMP ADMIN LOGIN (until backend)
  if (phone === "9999999999" && password === "admin123") {
    return {
      success: true,
      token: "mock_admin_token",
      user: {
        id: "admin_1",
        name: "Admin",
        phone: "9999999999",
        email: "admin@mukshi.dev",
        role: "admin",
        verified: true,
        premium: true,
      },
    };
  }

  throw new Error("Invalid phone or password");
};

/**
 * Login user
 */

export const logout = () => {
  localStorage.clear();
};
