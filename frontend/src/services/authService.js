import axios from "axios";
import { User } from "../types/User";
const API_URL = "http://localhost:8080/api";

const login = async (username, password, rememberMe = false) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      username,
      password,
    });

    const { token, username: name, role } = response.data;

    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem("token", token);

    setAuthToken(token);

    return { token, username: name, role };
  } catch (error) {
    throw new Error(
      error?.response?.data?.message ||
        error?.response?.data?.error ||
        "An error occurred during login"
    );
  }
};

const logout = () => {
  localStorage.removeItem("token");
  sessionStorage.removeItem("token");
};

const getCurrentUser = async () => {
  try {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) return null;

    authService.setAuthToken(token);
    const response = await axios.get(`${API_URL}/users/me`);

    return User.fromJson(response.data);
  } catch (error) {
    console.error("Error fetching current user:", error);
    return null;
  }
};

const register = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/users/register`, userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: error.toString() };
  }
};

const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common["Authorization"];
  }
};

const initializeAuth = () => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  if (token) {
    setAuthToken(token);
    return true;
  }

  return false;
};

const authService = {
  login,
  logout,
  getCurrentUser,
  register,
  setAuthToken,
  initializeAuth,
};

export default authService;
