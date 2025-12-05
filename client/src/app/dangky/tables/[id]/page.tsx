"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "@/src/lib/api/axios";
import Countdown from "@/src/app/components/Countdown";
// import axios from "axios"; // Uncomment if you have your axios setup ready

const TABLES_URL = "http://localhost:8080/api/tables";

export default function TableRegistration() {
  const router = useRouter();
  const params = useParams();
  const [isOccupied, setIsOccupied] = useState(false);
  const [prefix, setPrefix] = useState("S");
  const [formData, setFormData] = useState({
    pin: "",
    username: "",
    time: 30,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" }); // { type: 'success' | 'error', text: '' }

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: "", text: "" });

    // Basic validation
    if (!formData.username || !tableId) {
      setMessage({ type: "error", text: "Please enter your Student ID." });
      setIsLoading(false);
      return;
    }

    try {
      console.log("Submitting form data:", formData);

      if (isOccupied) {
        // Cancelation logic
        await axios
          .get(
            `${TABLES_URL}/${tableId}/clear`
            // { username: formData.username ,
            // pin: formData.pin }
          )
          .then((res) => {
            console.log(res.data);
          });
        console.log("Submitting cancelation for form data:", formData);
        setMessage({
          type: "success",
          text: `Successfully canceled Table ${prefix}${tableId}!`,
        });
        setIsOccupied(false);
        setIsLoading(false);
        return;
      } else {
        // Reservation logic
        await axios
          .put(`${TABLES_URL}/${tableId}`, { username: formData.username })
          .then((res) => {
            console.log("successfully reserved");
            setIsOccupied(true);
            // setFormData((prev) => ({ ...prev, mssv: "" }));
          });
      }

      // Simulating API delay for demo
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Success handling
      setMessage({
        type: "success",
        text: `Successfully registered Table ${prefix}${tableId}!`,
      });

      // Optional: Redirect after short delay
      setTimeout(() => {
        // router.push("/"); // Go back to dashboard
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

  const onExpired = async () => {
    await axios.get(
      `${TABLES_URL}/${tableId}/clear`
      // { pin: formData.pin }
    );
    console.log("session ended");
    alert("Your table session has ended.");

    setIsOccupied(false);
  };
  // 2. On mount, try to get the username/MSSV from localStorage
  useEffect(() => {
    // Pre-fill username from localStorage if user is logged in
    if (typeof window !== "undefined") {
      const storedUsername = localStorage.getItem("username");
      if (storedUsername) {
        setFormData((prev) => ({ ...prev, username: storedUsername }));
      }
    }

    const checkLockerStatus = async () => {
      try {
        console.log("locker checking");
        console.log(`${TABLES_URL}/${tableId}`); // Remove 'T' prefix

        await axios.get(`${TABLES_URL}/${tableId}`).then((res) => {
          console.log("RESPONSE:");

          console.log(res.data);
          setIsOccupied(!res.data.availability);
          setPrefix(res.data.type == "single" ? "S" : "G");
          // console.log(isOccupied);
        });
      } catch (error) {
        console.error("Error checking locker status:", error);
      }
    };

    checkLockerStatus();
  }, [isOccupied, tableId, prefix]);

  return (
    <>
      <div className="flex min-h-screen items-center justify-center font-sans bg-gray-100 p-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8 border border-gray-100">
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
            {isOccupied ? "Table Cancelation" : "Table Reservation"}
          </h1>
          <p className="text-center text-gray-500 mb-8 text-sm">
            Verify your details to reserve Table:{" "}
            <span className="font-semibold text-gray-700">
              {prefix}
              {tableId}
            </span>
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

            {/* Input 1: Table ID (Read-only) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Table ID
              </label>
              <input
                type="text"
                name="tableId"
                value={`${prefix}${tableId}`}
                readOnly
                className="block w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 text-gray-500 cursor-not-allowed font-mono focus:outline-none"
              />
              <p className="text-xs text-gray-400 mt-1">
                * This reservation is for the Table ID shown above.
              </p>
            </div>

            {/* Input x: nhập giờ muon đặt */}
            {isOccupied ? (
              <Countdown
                targetDate={new Date(Date.now() + 10 * 1000).getTime()}
                title="Current session ends in"
                func={onExpired}
              />
            ) : (
              <div>
                <label
                  htmlFor="time"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Time to reserve (in minutes)
                </label>
                <input
                  id="time"
                  type="number"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  placeholder="Min 30 minutes"
                  className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out outline-none"
                />
              </div>
            )}

            {/* Input 2: MSSV (Editable, pre-filled) */}
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Student ID (MSSV)
              </label>
              <input
                id="username"
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                placeholder="Enter your Student ID"
                className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out outline-none"
              />
            </div>
            {/* Input 3: pin (Editable, pre-filled) */}
            <div>
              <label
                htmlFor="pin"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Security pin (Optional)
              </label>
              <input
                id="pin"
                type="password"
                name="pin"
                value={formData.pin}
                onChange={handleChange}
                placeholder="Enter your Security pin"
                className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out outline-none"
              />
            </div>
            {/* Buttons */}
            {/* Submit button */}
            <div className="flex flex-col gap-3 mt-8">
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-2.5 rounded-lg font-semibold text-white shadow-md transition duration-200 ease-in-out
                ${
                  isLoading
                    ? `bg-${isOccupied ? "red" : "blue"}-400 cursor-wait`
                    : `bg-${isOccupied ? "red" : "blue"}-600 hover:bg-${
                        isOccupied ? "red" : "blue"
                      }-700`
                }`}
              >
                {isLoading
                  ? "Processing..."
                  : isOccupied
                  ? "Confirm Cancelation"
                  : "Confirm Reservation"}
              </button>

              {/* back to home button */}
              <button
                type="button"
                onClick={() => router.push("/")}
                className="w-full py-2.5 rounded-lg font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150 ease-in-out"
              >
                Back to home
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
