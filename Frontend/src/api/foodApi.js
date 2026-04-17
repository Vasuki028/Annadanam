import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Add token automatically if it exists
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // read from localStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// POST → add new donation
export const postDonation = (data) => API.post("/food/donate", data);

// GET → fetch all donations
export const getDonations = () => API.get("/food/available");

// PATCH → claim a donation
export const claimDonation = (id) => API.patch(`/food/claim/${id}`);
