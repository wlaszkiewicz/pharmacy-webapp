import axios from "axios";
const API_URL = "http://localhost:8080/api/drugs/admin";
const getToken = () =>
  localStorage.getItem("token") || sessionStorage.getItem("token");

const getAuthHeaders = () => {
  const token = getToken();
  if (!token) {
    console.error("No token found for authenticated request");
    return {};
  }
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

const getAllAdminDrugs = async (page = 0, size = 10) => {
  try {
    const response = await axios.get(
      `${API_URL}?page=${page}&size=${size}`,
      getAuthHeaders()
    );

    return response.data?.content ?? response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "An error occurred while fetching drugs",
      }
    );
  }
};

const adminService = {
  getAllAdminDrugs,
};

export default adminService;
