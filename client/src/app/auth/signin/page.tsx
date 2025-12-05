"use client";

import Link from "next/dist/client/link";
import axios from "axios";
import { useEffect, useState } from "react";
import { Input } from "../../components/Input";
import { Card } from "../../components/Card";
import path from "../../utils/path";
// import { cookies } from "next/headers";
// const LOGIN_URL = "/auth/signin";
// const LOGIN_URL = "http://localhost:8080/auth/signin";

const inputList = [
  {
    label: "Username or email",
    type: "text",
    name: "username",
    id: "username",
    placeholder: "Enter your username or email",
    required: true,
  },
  {
    label: "Password",
    type: "password",
    name: "password",
    id: "password",
    placeholder: "Enter your password",
    required: true,
  },
];

export default function Home() {
  // const { setAuth } = useContext(AuthContext);

  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  const [errMsg, setErrMsg] = useState("");
  const [err, setErr] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // console.log(form) // log form data for testing

    const { username, password } = form;

    try {
      console.log("waiting for auth..");
      // console.log("connecting to " + path.api.auth + "/signin");

      const response = await axios.post(
        path.api.auth + "/signin",
        JSON.stringify({ username, password }),
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );
      console.log("response data: ", response?.data);

      if (await response?.data?.accessToken) {
        // redirect back to home page after successful login
        console.log(response.data.message);

        localStorage.setItem("accessToken", response.data.accessToken);
        localStorage.setItem("username", username);

        setSuccess(true);
        await new Promise((r) => setTimeout(r, 1500));
        window.location.href = "/"; // auto Redirect to home page
      }
    } catch (err) {
      // its either wrong password or username (for "security" purposes)
      // if (err?.message) {
      //   // console.log("Error message: ", err.message);
      //   setErrMsg("Wrong username or password");
      //   setErr(true);
      // }
      // its either wrong password or username (for "security" purposes)
      // else
      if (err === 400) {
        setErrMsg("Wrong username or password");
        setErr(true);
      }
      // no response from server check server status
      else {
        setErrMsg("No Server Response!");
        setErr(true);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setErr(false);
    console.log(form);
  };
  useEffect(() => {
    // navigate to home if access token exists
    if (localStorage.getItem("accessToken")) {
      window.location.href = "/";
    }
  }, []);
  return (
    <>
      {/* <div className="form-container rounded-xl bg-white p-10 shadow-xl w-full max-w-sm"> */}
      <Card title="Login" className="w-full max-w-sm">
        <form id="login-form" onSubmit={handleSubmit}>
          {/* Error/ Success Messages */}
          {success ? (
            <>
              {/* Success Message */}
              <div className="success bg-green-100 text-green-700 p-3 rounded-lg text-center font-semibold mb-6">
                Login success! redirecting...
              </div>
            </>
          ) : (
            <>
              {/* Sign In error message */}
              {err ? (
                <div className="err bg-red-100 text-red-700 p-3 rounded-lg text-center font-medium mb-4">
                  <span className="message">{errMsg}</span>
                </div>
              ) : (
                // Display nothing if no error nor success
                <></>
              )}
              {inputList.map((input) => (
                <div key={input.name} className="mt-4">
                  <Input
                    label={input.label}
                    name={input.name}
                    type={input.type}
                    placeholder={input.placeholder}
                    required={input.required}
                    // Input Styling matched to Sign Up
                    className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
                    onChange={handleChange}
                  />
                </div>
              ))}
              <div className="mt-1 mb-4 text-sm text-right">
                <Link
                  href="/auth/forgot-password"
                  className="link text-blue-600 hover:text-blue-700 font-medium hover:underline transition duration-150 ease-in-out"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="redirect-link mb-6 text-sm text-center text-gray-400">
                Don't have an account?{" "}
                <Link
                  href="/auth/signup"
                  className="link text-blue-600 hover:text-blue-700 font-medium hover:underline transition duration-150 ease-in-out"
                >
                  Create account
                </Link>
              </div>
              <button
                type="submit"
                className="submit-btn w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 ease-in-out shadow-md"
              >
                Login
              </button>
            </>
          )}
          <div className="return-btn mt-6 text-center text-sm">
            <Link
              href={"/"}
              className="link text-gray-500 hover:text-blue-600 hover:underline transition duration-150 ease-in-out"
            >
              Return to Home
            </Link>
          </div>
        </form>
      </Card>
    </>
  );
}
