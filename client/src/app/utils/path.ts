const BASE_API_URL = "http://localhost:8080/api";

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
    feedback: `${BASE_API_URL}/feedback`,
    lockers: `${BASE_API_URL}/lockers`,
    tables: `${BASE_API_URL}/tables`,
    users: `${BASE_API_URL}/users`,
    contacts: `${BASE_API_URL}/contacts`,
  },
} as const;

export default path;
