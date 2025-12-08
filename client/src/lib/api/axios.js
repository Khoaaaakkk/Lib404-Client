import axios from "axios";

const http = axios.create({
  baseURL: "https://lib404-back-end-53zq.onrender.com",
  // baseURL: "http://localhost:8080", user for local testing
  withCredentials: true,
  headers: {
    "Content-type": "application/json",
    "Access-Control-Allow-Origin": "*",
  },
});

http.interceptors.request.use((config) => {
  // You can modify the request config here if needed
  const { accessToken } = sessionStorage;
  if (accessToken) {
    config.headers["Authorization"] = `Bearer ${accessToken}`;
  }
  return config;
});

export default http;
