import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/files", // עדכון לכתובת ולפורט של הבאקנד
});

export default api;