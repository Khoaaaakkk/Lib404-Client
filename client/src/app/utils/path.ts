let BASE_API_URL = "http://localhost:8080/api";
if (!process.env.NEXT_PUBLIC_BASE_API_URL) {
  // BASE_API_URL = "https://lib404-back-end.onrender.com/api";
  BASE_API_URL = "https://lib404-back-end-53zq.onrender.com/api";
}
BASE_API_URL = "http://localhost:8080/api";
// BASE_API_URL = "https://lib404-back-end-53zq.onrender.com/api";
const path = {
  home: "/",
  signin: "/auth/signin",
  signup: "/auth/signup",
  forgotpassword: "/auth/forgot-password",
  contacts: "/contacts",
  profile: "/profile",
  settings: "/settings",
  aboutus: "/about-us",
  feedback: "/feedback",
  api: {
    auth: `${BASE_API_URL}/auth`,
    feedbacks: `${BASE_API_URL}/feedbacks`,
    users: `${BASE_API_URL}/users`,
    lockers: `${BASE_API_URL}/lockers`,
    rooms: `${BASE_API_URL}/rooms`,
    tables: `${BASE_API_URL}/tables`,
    contacts: `${BASE_API_URL}/contacts`,
  },
} as const;

export default path;
