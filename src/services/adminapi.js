// src/api/adminApi.js
import axios from "axios";

const API_URL = "http://localhost:3000/admin";

// ✅ Register Admin
export const adminRegisterApi = async (adminData) => {
  try {
    const res = await axios.post(`${API_URL}/register`, adminData);
    return res.data;
  } catch (error) {
    console.error("Admin Registration Error:", error.response?.data || error);
  }
};

// ✅ Delete Teacher by ID
export const deleteTeacherApi = async (teacherId) => {
  try {
    const res = await axios.delete(`${API_URL}/teacher/${teacherId}`);
    return res.data;
  } catch (error) {
    console.error("Error deleting teacher:", error.response?.data || error);
  }
};

// ✅ Delete Child by ID
export const deleteChildApi = async (childId) => {
  try {
    const res = await axios.delete(`${API_URL}/child/${childId}`);
    return res.data;
  } catch (error) {
    console.error("Error deleting child:", error.response?.data || error);
  }
};

export const getComplaints = async () => {
  const token = localStorage.getItem("token");  // ✅ Get JWT Token

  const res = await axios.get('http://localhost:3000/complaints', {
    headers: {
      Authorization: `Bearer ${token}`         // ✅ Send Token
    }
  });

  return res.data;
};

export const replyComplaint = async ({ id, reply }) => {
  const token = localStorage.getItem("token");
  return axios.put(
    `http://localhost:3000/complaints/${id}/reply`,
    { reply },
    { headers: { Authorization: `Bearer ${token}` } }
  );
};

export const deleteComplaint = async (id) => {
  const token = localStorage.getItem("token");
  return axios.delete(`http://localhost:3000/complaints/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};


export const getComplaintById = async (id) => {
  const res = await axios.get(`http://localhost:3000/complaints/${id}`);
  return res.data;
}
