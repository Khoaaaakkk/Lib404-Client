import axios from "axios";

const http = axios.create({
  // baseURL: ,
  baseURL: "https://lib404-back-end-53zq.onrender.com",
  headers: {
    "Content-type": "application/json",
    "Access-Control-Allow-Origin": "*",
  },
});
export default http;
