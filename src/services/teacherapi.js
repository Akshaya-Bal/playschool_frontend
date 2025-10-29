import axios from "axios";


const API_URL = "http://localhost:3000/teacher";


export const getTeachersApi = async () => {
  try {
    const res = await axios.get(`${API_URL}/getteachers`);
    return res.data;
    
  } catch (error) {
    console.error("Error fetching teachers:", error.response?.data || error);
    throw error;
  }
};
