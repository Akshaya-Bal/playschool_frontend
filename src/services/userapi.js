import axios from "axios";


const API_URL = "http://localhost:3000/user";

export const registerChild = async (childData) => {
  try {
    const res = await axios.post(`${API_URL}/register`, childData);
    return res.data;

  } catch (error) {
console.log(error);

  }
};


export const loginUser = async (userData) => {
  try{
       const res = await axios.post(`${API_URL}/login`, userData);
      return res.data;
  }catch(error){
    console.log(error);

  }

};


export const getChildrenApi = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
    
  } catch (error) {
    console.error("Error fetching children:", error.response?.data || error);
    throw error;
  }
};


export const createComplaint = async (complaintData) => {
  try {
    const token = localStorage.getItem("token"); // Retrieve JWT

    const res = await axios.post(
      "http://localhost:3000/complaints",
      complaintData,
      {
        headers: {
          Authorization: `Bearer ${token}`, // Add token here
        },
        withCredentials: true,
      }
    );
    return res.data;
  } catch (error) {
    console.error("Error creating complaint:", error.response?.data || error);
    throw error;
  }
};


export const getChildById = async (id) => {
  const res = await axios.get(`${API_URL}/children/${id}`);
  return res.data;
};


export const getOwnComplaints = async () => {
  const token = localStorage.getItem("token"); // assuming token is stored
  const res = await axios.get("http://localhost:3000/complaints/mycomplaints", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const deleteComplaintById = async (id) => {
  const token = localStorage.getItem("token");
  const res = await axios.delete(`http://localhost:3000/complaint/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};