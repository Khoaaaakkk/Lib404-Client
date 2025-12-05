"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
// import axios from "axios"; // Uncomment if you have your axios setup ready

export default function LockerRegistration() {
  const router = useRouter();
  const params = useParams();

  // 1. Get the Locker ID from the URL params directly.
  // The error suggests an asynchronous access issue, but by being a 'use client'
  // component, this access should be synchronous and direct.
  // We handle potential undefined access with the nullish coalescing operator for safety.
  const lockerId = params.id ?? "Locker ID Missing";

  const [formData, setFormData] = useState({
    lockerId: lockerId,
    mssv: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" }); // { type: 'success' | 'error', text: '' }

<<<<<<< Updated upstream
  // 2. On mount, try to get the username/MSSV from localStorage
  useEffect(() => {
    // Check if the component is mounted on the client before accessing localStorage
    if (typeof window !== "undefined") {
      const storedUsername = localStorage.getItem("username");
      if (storedUsername) {
        setFormData((prev) => ({ ...prev, mssv: storedUsername }));
      }
    }
  }, []);

  const handleChange = (e) => {
=======
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
>>>>>>> Stashed changes
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
<<<<<<< Updated upstream
    setMessage(null);
=======
    setMessage({ type: "", text: "" });
    console.log(formData);
>>>>>>> Stashed changes

    // Basic validation
    if (!formData.mssv || !formData.lockerId) {
      setMessage({ type: "error", text: "Please enter your Student ID." });
      setIsLoading(false);
      return;
    }

    try {
      console.log(formData);

      //TODO: call table registration API here
      // --- API CALL LOGIC HERE ---
      console.log("Submitting form data:", formData);

      // Simulating API delay for demo
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Success handling
      setMessage({
        type: "success",
        text: `Successfully registered Locker ${lockerId} for MSSV ${formData.mssv}!`,
      });

      // Optional: Redirect after short delay
      setTimeout(() => {
        router.push("/"); // Go back to dashboard
      }, 2000);
    } catch (error) {
      // In a real app, check error.response.data for specific error messages
      console.error("Registration API Error:", error);
      setMessage({
        type: "error",
        text: "Registration failed. Please check your MSSV and try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center font-sans bg-gray-100 p-4">
      <title>Locker Registration</title>

      <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Locker Reservation
        </h1>
        <p className="text-center text-gray-500 mb-8 text-sm">
          Verify your details to reserve Locker:{" "}
          <span className="font-semibold text-gray-700">{lockerId}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Success/Error Message Banner */}
          {message && (
            <div
              className={`p-3 rounded-lg text-sm text-center font-medium ${
                message.type === "success"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Input 1: Locker ID (Read-only) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Locker ID
            </label>
            <input
              type="text"
              name="lockerId"
              value={formData.lockerId}
              readOnly
              className="block w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 text-gray-500 cursor-not-allowed font-mono focus:outline-none"
            />
            <p className="text-xs text-gray-400 mt-1">
              * This reservation is for the Locker ID shown above.
            </p>
          </div>

          {/* Input 2: MSSV (Editable, pre-filled) */}
          <div>
            <label
              htmlFor="mssv"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Student ID (MSSV)
            </label>
            <input
              id="mssv"
              type="text"
              name="mssv"
              value={formData.mssv}
              onChange={handleChange}
              required
              placeholder="Enter your Student ID"
              className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 mt-8">
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-2.5 rounded-lg font-semibold text-white shadow-md transition duration-200 ease-in-out
                ${
                  isLoading
                    ? "bg-blue-400 cursor-wait"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
            >
              {isLoading ? "Processing..." : "Confirm Reservation"}
            </button>

            <button
              type="button"
              onClick={() => router.back()}
              className="w-full py-2.5 rounded-lg font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150 ease-in-out"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
