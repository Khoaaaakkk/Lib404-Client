"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "@/src/lib/api/axios";
import Notification from "@/src/app/components/Notification";
import { Input } from "@/src/app/components/Input";
// import axios from "axios"; // Uncomment if you have your axios setup ready

const LOCKERS_URL = "http://localhost:8080/api/lockers";
const inputList = [
  { name: "username", label: "MSSV", placeholder: "Enter your Student ID" },
  {
    name: "pin",
    label: "Security pin (Optional)",
    placeholder: "Enter your Security Pin",
  },
];

export default function LockerRegistration() {
  return <div>Locker Registration Page Coming Soon!!!</div>;
}

// export default function LockerRegistration() {
//   const router = useRouter();
//   const params = useParams();
//   const [isOccupied, setIsOccupied] = useState(false);
//   const [formData, setFormData] = useState({
//     pin: "",
//     username: "",
//     time: 30,
//   });
//   const [notification, setNotification] = useState<{
//     message: string;
//     type: "success" | "error" | "";
//     isVisible: boolean;
//   }>({ message: "", type: "", isVisible: false });
//   const [isLoading, setIsLoading] = useState(false);
//   const [message, setMessage] = useState({ type: "", text: "" }); // { type: 'success' | 'error', text: '' }

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setMessage({ type: "", text: "" });
//     console.log(formData);

//     // Basic validation
//     if (!formData.username || !lockerId) {
//       // no input error case
//       setNotification({
//         message: "Please enter your Student ID.",
//         type: "error",
//         isVisible: true,
//       });
//       setIsLoading(false);
//       return;
//     }

//     try {
//       console.log("Submitting form data:", formData);

//       if (isOccupied) {
//         // call CANCELLATION logic
//         // input: lockerId (param), username, pin
//         // output: success/fail message

//         await axios
//           .get(
//             `${LOCKERS_URL}/${lockerId}/clear`
//             // { username: formData.username ,
//             // pin: formData.pin }
//           )
//           .then((res) => {
//             console.log(res.data);
//           });
//         console.log("Submitting cancelation for form data:", formData);
//         setNotification({
//           message: `Successfully canceled Locker ${lockerId}!`,
//           type: "success",
//           isVisible: true,
//         });
//         setIsOccupied(false);
//         setIsLoading(false);
//         return;
//       } else {
//         // call RESERVATION logic
//         // input: lockerId (param), username, pin
//         // output: success/fail message
//         await axios
//           .put(`${LOCKERS_URL}/${lockerId}`, {
//             username: formData.username,
//             pin: formData.pin,
//           })
//           .then((res) => {
//             console.log("successfully reserved");
//             setIsOccupied(true);
//             // setFormData((prev) => ({ ...prev, mssv: "" }));
//           });
//       }

//       // Simulating API delay for demo

//       // Success handling
//       setNotification({
//         message: `Successfully registered Locker ${lockerId}!`,
//         type: "success",
//         isVisible: true,
//       });

//       // Optional: Redirect after short delay
//       setTimeout(() => {
//         // router.push("/"); // Go back to dashboard
//       }, 2000);
//     } catch (error) {
//       // In a real app, check error.response.data for specific error messages
//       console.error("Registration API Error:", error);
//       setNotification({
//         message: "Registration failed. Please check your MSSV and try again.",
//         type: "error",
//         isVisible: true,
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };
//   // 2. On mount, try to get the username/MSSV from localStorage
//   useEffect(() => {
//     // Pre-fill username from localStorage if user is logged in
//     if (typeof window !== "undefined") {
//       const storedUsername = localStorage.getItem("username");
//       if (storedUsername) {
//         setFormData((prev) => ({ ...prev, username: storedUsername }));
//       }
//     }

//     const checkLockerStatus = async () => {
//       try {
//         console.log("locker checking");
//         console.log(`${LOCKERS_URL}/${lockerId}`); // Remove 'L' prefix

//         await axios.get(`${LOCKERS_URL}/${lockerId}`).then((res) => {
//           console.log("RESPONSE:");

//           console.log(res.data);
//           setIsOccupied(!res.data.availability);
//           // console.log(isOccupied);
//         });
//       } catch (error) {
//         console.error("Error checking locker status:", error);
//       }
//     };

//     checkLockerStatus();
//   }, [isOccupied, lockerId]);

//   // Auto-hide message after 30 seconds
//   useEffect(() => {
//     setTimeout(() => {
//       setNotification((prev) => ({ ...prev, isVisible: false }));
//     }, 30000);
//   }, [notification.isVisible]);
//   return (
//     <>
//       <Notification
//         message={notification.message}
//         type={notification.type}
//         isVisible={notification.isVisible}
//       />
//       <div className="flex min-h-screen items-center justify-center font-sans bg-gray-100 p-4">
//         <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8 border border-gray-100">
//           <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
//             {isOccupied ? "Locker Cancelation" : "Locker Reservation"}
//           </h1>
//           <p className="text-center text-gray-500 mb-8 text-sm">
//             Verify your details to reserve Locker:{" "}
//             <span className="font-semibold text-gray-700">L{lockerId}</span>
//           </p>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Success/Error Message Banner */}

//             {/* Input 1: Locker ID (Read-only) */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Locker ID
//               </label>
//               <input
//                 type="text"
//                 name="lockerId"
//                 value={`L${lockerId}`}
//                 readOnly
//                 className="block w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 text-gray-500 cursor-not-allowed font-mono focus:outline-none"
//               />
//               <p className="text-xs text-gray-400 mt-1">
//                 * This reservation is for the Locker ID shown above.
//               </p>
//             </div>

//             {/* Input 2: MSSV (Editable, pre-filled) */}
//             {inputList.map((input) => (
//               <div key={input.name}>
//                 <Input
//                   label={input.label}
//                   name={input.name}
//                   value={formData[input.name]}
//                   type={input.name === "pin" ? "password" : "text"}
//                   onChange={handleChange}
//                   required={input.name === "username"}
//                   placeholder={`Enter your ${input.label}`}
//                   className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out outline-none"
//                 />
//               </div>
//             ))}

//             {/* Buttons */}
//             {/* Submit button */}
//             <div className="flex flex-col gap-3 mt-8">
//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className={`w-full py-2.5 rounded-lg font-semibold text-white shadow-md transition duration-200 ease-in-out
//                 ${
//                   isLoading
//                     ? `bg-${isOccupied ? "red" : "blue"}-400 cursor-wait`
//                     : `bg-${isOccupied ? "red" : "blue"}-600 hover:bg-${
//                         isOccupied ? "red" : "blue"
//                       }-700`
//                 }`}
//               >
//                 {isLoading
//                   ? "Processing..."
//                   : isOccupied
//                   ? "Confirm Cancelation"
//                   : "Confirm Reservation"}
//               </button>

//               {/* back to home button */}
//               <button
//                 type="button"
//                 onClick={() => router.push("/")}
//                 className="w-full py-2.5 rounded-lg font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150 ease-in-out"
//               >
//                 Back to home
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// }
