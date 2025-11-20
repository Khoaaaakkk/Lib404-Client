// ./src/app/auth/signup/page.tsx
"use client";

import Link from "next/link";
import { Input } from "../../components/Input";
import { useState } from "react";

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
    placeholder: "Enter your email",
    required: true,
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
    name: "confirm-pwd",
    id: "confirm-pwd",
    placeholder: "Re-enter password",
    required: true,
  },
];

export default function SignUp() {
  function handleSubmit(e) {
    e.preventDefault();
    console.log("sign up success");
  }
  const [form, setForm] = useState({
    username: "",
    password: "",
    signinoption: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.key]: e.target.value,
    });
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-white">
      <title>Sign Up</title>
      <div className="auth-box rounded-lg bg-white dark:bg-gray-800 p-8 shadow-md shadow-gray-700/50">
        <form id="login-form" className="form-box" onSubmit={handleSubmit}>
          <div className="text-lg text-center mb-4">Create Your Account</div>
          {inputList.map((input) => (
            <Input
              key={input.name}
              label={input.label}
              name={input.name}
              type={input.type}
              placeholder={input.placeholder}
              required={input.required}
              className="block w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              onChange={handleChange}
            />
          ))}
          <div className="redirect-link mb-4 text-sm">
            Already have an account?{" "}
            <Link href="/auth/signin" className="text-blue-600 hover:underline">
              sign in
            </Link>
          </div>
          <button className="submit-btn">Create account</button>
          <div className="back-home mt-4 text-center text-sm">
            <Link href={"/"} className="hover:text-blue-600 hover:underline">
              Return to Home
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
