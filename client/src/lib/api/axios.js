import axios from "axios";

export default axios.create({
  // baseURL: ,
  baseURL: "http://localhost:8080" | "https://lib4-uit-back-end.vercel.app/",
});
