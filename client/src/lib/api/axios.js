import axios from "axios";

const http = axios.create({
  baseURL: "https://lib404-back-end-53zq.onrender.com",
  // baseURL: "http://localhost:8080",
  headers: {
    "Content-type": "application/json",
    "Access-Control-Allow-Origin": "*",
  },
});
export default http;
