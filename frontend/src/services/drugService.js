import axios from "axios";

const API_URL = "http://localhost:8080/api/drugs";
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

const getAllDrugs = async (page = 0, size = 10) => {
  try {
    const response = await axios.get(
      `${API_URL}?page=${page}&size=${size}`,
      getAuthHeaders()
    );
    return response.data.content || response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "An error occurred while fetching drugs",
      }
    );
  }
};

const getDrugById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`, getAuthHeaders());
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "An error occurred while fetching the drug",
      }
    );
  }
};

const createDrug = async (drugData) => {
  try {
    const response = await axios.post(API_URL, drugData, getAuthHeaders());
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Error creating drug" };
  }
};

const deleteDrug = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`, getAuthHeaders());
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "An error occurred while deleting the drug",
      }
    );
  }
};

const updateDrug = async (id, drugData) => {
  try {
    const response = await axios.put(
      `${API_URL}/${id}`,
      drugData,
      getAuthHeaders()
    );
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "An error occurred while updating the drug",
      }
    );
  }
};

const drugService = {
  getAllDrugs,
  getDrugById,
  createDrug,
  deleteDrug,
  updateDrug,
};

export default drugService;
