// src/services/auth.js
import API from "./api";

export const login = async (credentials) => {
  try {
    const response = await API.post("/Authentication/login", credentials);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || "Login failed");
    }
    throw new Error("Network error");
  }
};

export const register = async (formData) => {
  try {
    const response = await API.post("/authentication/register", formData);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || "Registration failed");
    }
    throw new Error("Server error");
  }
};

/**
 * Logs out a user by clearing the JWT token.
 */
export const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "/login";
};

/**
 * Checks if the user is authenticated.
 */
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

