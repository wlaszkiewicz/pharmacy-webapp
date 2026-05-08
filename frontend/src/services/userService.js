import axios from "axios";

const API_URL = "http://localhost:8080/api/users";

const getAllUsers = async (
  page = 0,
  size = 10,
  sort = "id",
  direction = "asc"
) => {
  try {
    const response = await axios.get(
      `${API_URL}?page=${page}&size=${size}&sort=${sort}&direction=${direction}`
    );
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "An error occurred while fetching users",
      }
    );
  }
};

const getUserById = async (id) => {
  try {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    const response = await axios.get(`${API_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "An error occurred while fetching the user",
      }
    );
  }
};

const registerUserAsAdmin = async (userData) => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  const response = await axios.post(`${API_URL}/admin`, userData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const registerUser = async (userData) => {
  try {
    const response = await axios.post(API_URL, userData);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "An error occurred during registration",
      }
    );
  }
};

const updateUser = async (userData) => {
  try {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    const response = await axios.put(`${API_URL}/me`, userData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    const backendErrors = err.response?.data?.errors;
    throw new Error(
      backendErrors && backendErrors.length
        ? backendErrors.join(", ")
        : "Update failed"
    );
  }
};

const adminUpdateUser = async (id, userData) => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  try {
    const response = await axios.put(`${API_URL}/${id}`, userData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("💥 Admin update failed with error:", error);

    let message = "An error occurred while updating the user";
    if (error.response) {
      if (typeof error.response.data === "string") {
        message = error.response.data;
      } else if (error.response.data?.message) {
        message = error.response.data.message;
      } else if (error.response.data?.error) {
        message = error.response.data.error;
      } else if (typeof error.response.data === "object") {
        message = JSON.stringify(error.response.data);
      }
    } else if (error.message) {
      message = error.message;
    }

    throw new Error(message);
  }
};

const deleteUser = async (id) => {
  try {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    await axios.delete(`${API_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return true;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "An error occurred while deleting the user",
      }
    );
  }
};

const userService = {
  getAllUsers,
  getUserById,
  registerUser,
  updateUser,
  deleteUser,
  adminUpdateUser,
  registerUserAsAdmin,
};

export default userService;
