
import axios from "axios";

const api = axios.create({
  baseURL: "https://hotel-backend-btam.onrender.com"
});

export default api;
