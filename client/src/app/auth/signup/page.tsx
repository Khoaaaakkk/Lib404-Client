// ./src/app/auth/signup/page.tsx
"use client";

import Link from "next/link";
import { Input } from "../../components/Input";
import { useEffect, useState } from "react";
import axios from "axios";
import { checkCustomRoutes } from "next/dist/lib/load-custom-routes";
import { Card } from "../../components/Card";
import { Metadata } from "next/dist/lib/metadata/types/metadata-interface";

const SIGNUP_URL = "http://localhost:8080/api/auth/signup";

const inputList = [
  {
    label: "Username",
    type: "text",
    name: "username",
    id: "username",
    placeholder: "Enter your username",
    required: true,
  },
  {
    label: "Email",
    type: "email",
    name: "email",
    id: "email",
    placeholder: "Enter your email (optional)",
    required: false,
  },
  {
    label: "Password",
    type: "password",
    name: "pwd",
    id: "pwd",
    placeholder: "Min. 8 characters",
    required: true,
  },
  {
    label: "Confirm Password",
    type: "password",
    name: "confirmpwd",
    id: "confirmpwd",
    placeholder: "Re-enter password",
    required: true,
  },
];

export default function SignUp() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    pwd: "",
    confirmpwd: "",
  });

  const [errMsg, setErrMsg] = useState("");
  const [err, setErr] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErr(false);

    console.log("submit");
    // console.log(form);

    const { username, email, pwd, confirmpwd } = form;

    if (pwd.length < 8) {
      // console.error("Password must be at least 8 characters long");
      setErrMsg("Password must be at least 8 characters long");
      setErr(true);
      return; // stop further execution
    } else {
      setErrMsg("");
    }

    // check if passwords match
    if (pwd !== confirmpwd) {
      // console.error("Passwords do not match");
      setErrMsg("Passwords do not match");
      setErr(true);
      // TODO: set border red on password input field
      return; // stop further execution
    } else {
      setErrMsg("");
    }

    // proceed with signup
    try {
      console.log("waiting for signup..");
      const response = await axios.post(
        SIGNUP_URL,
        JSON.stringify({
          username,
          email,
          password: pwd,
        }),
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      console.log(response?.data);

      // handle successful signup (e.g., redirect to signin page)
      if (response?.data?.message) {
        console.log(response.data.message);
        setSuccess(true);
        // redirect to signin page after successful signup'
        await new Promise((r) => setTimeout(r, 1000));
        window.location.href = "/auth/signin";
      }
    } catch (err) {
      console.error("Signup failed:", err);
      // if (err?.response?.status === 409) {
      //   setErrMsg("Username already taken");
      //   setErr(true);
      // } else if (err?.response?.status === 410) {
      //   setErrMsg("Email already registered");
      //   setErr(true);
      // } else if (err?.message) {
      //   setErrMsg(err.message);
      //   setErr(true);
      // }
      // no response from server check server status
      // else {
      setErrMsg("No Server Response!");
      setErr(true);
      // }

      // // its either wrong password or username (for "security" purposes)
      // if (err?.message) {
      //   // console.log("Error message: ", err.message);
      //   setErrMsg("Wrong username or password");
      //   setErr(true);
      // }
      // // its either wrong password or username (for "security" purposes)
      // else if (err?.response?.status === 400) {
      //   setErrMsg("Wrong username or password");
      //   setErr(true);
      // }
      // handle error (e.g., display error message)
    }
  };
  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    await setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    // setErr(false);
    // console.log(await form);
  };
  useEffect(() => {
    // navigate to home if access token exists
    if (localStorage.getItem("accessToken")) {
      window.location.href = "/";
    }
  }, []);
  return (
    <>
      {/* <div className="auth-box rounded-xl bg-white p-10 shadow-xl w-full max-w-sm"> */}
      <Card title="Create Your Account" className="w-full max-w-sm m-6">
        <form id="login-form" className="form-box" onSubmit={handleSubmit}>
          {/* Error/ Success Messages */}

          {success ? (
            <>
              {/* Display Sign Up Success Message */}
              <div className="success bg-green-100 text-green-700 p-3 rounded-lg text-center font-semibold mb-6">
                Sign up success! redirecting...
              </div>
            </>
          ) : (
            <>
              {/* Display Sign Up error message */}
              {err ? (
                <div className="err bg-red-100 text-red-700 p-3 rounded-lg text-center font-medium mb-4">
                  <span className="message">{errMsg}</span>
                </div>
              ) : (
                <>{/* Display nothing if no error nor success */}</>
              )}

              {inputList.map((input) => (
                <div key={input.name} className="mb-4">
                  <Input
                    label={input.label}
                    name={input.name}
                    type={input.type}
                    placeholder={input.placeholder}
                    required={input.required}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
                    onChange={handleChange}
                  />
                </div>
              ))}
              <div className="redirect-link mb-6 text-sm text-center text-gray-400">
                Already have an account?{" "}
                <Link
                  href="/auth/signin"
                  className="text-blue-600 hover:text-blue-700 font-medium hover:underline transition duration-150 ease-in-out"
                >
                  sign in
                </Link>
              </div>
              <button
                type="submit"
                className="submit-btn w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 ease-in-out shadow-md"
              >
                Create account
              </button>
            </>
          )}
          <div className="back-home mt-6 text-center text-sm">
            <Link
              href={"/"}
              className="text-gray-500 hover:text-blue-600 hover:underline transition duration-150 ease-in-out"
            >
              Return to Home
            </Link>
          </div>
        </form>
      </Card>
      {/* </div> */}
    </>
  );
}
