const BASE_API_URL = "localhost:8080/api";

export default path = {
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

    users: `${BASE_API_URL}/users`,
    contacts: `${BASE_API_URL}/contacts`,
  },
};
