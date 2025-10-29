// src/services/reviewapi.js
import axios from "axios";

const API_URL = "http://localhost:3000/review"; // change if different

// Submit or update review
export const submitReview = async (reviewData) => {
  const { data } = await axios.post(`${API_URL}/submit`, reviewData, {
    withCredentials: true,
  });
  return data;
};

// Get all reviews
export const getReviews = async () => {
  const { data } = await axios.get(`${API_URL}`, { withCredentials: true });
  return data;
};

// Delete own review
export const deleteMyReview = async () => {
  const { data } = await axios.delete(`${API_URL}/delete-my-review`, { withCredentials: true });
  return data;
};
