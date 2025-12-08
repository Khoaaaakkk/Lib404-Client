"use client";
import axios from "../../lib/api/axios";
import Image from "next/image";
import { useEffect, useState } from "react";
import path from "../utils/path";

// const ProfilePage = () => {
//   const [user, setUser] = useState({
//     username: "",
//     email: "",
//     profilePicture: `https://avatar.iran.liara.run/username?username=${"name"}`, // Placeholder image
//     firstName: "firstName",
//     lastName: "lastName",
//     bio: "This is my bio",
//     location: "Places",
//     memberSince: "January 2023",
//   });
//   const username = localStorage.getItem("username");
//   const getUserInfo = async () => {
//     // In a real application, you would fetch user data from your backend here
//     await axios
//       // api/users/:username
//       .get(path.api.users + `/${username}`, {
//         headers: {
//           "Content-Type": "application/json",
//           // Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
//         },
//         withCredentials: true,
//       }) // api/users/:username
//       .then((response) => {
//         setUser({ ...user, ...response.data });
//       });
//     // console.log(response);
//   };

//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState(user);

//   useEffect(() => {
//     getUserInfo();
//   }, []);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSave = () => {
//     setUser(formData);
//     setIsEditing(false);

//     // TODO: update user info API call
//     // In a real application, you would send formData to your backend here
//     alert(
//       "Profile updated! (In a real app, this would be saved to a database)"
//     );
//   };

//   const handleCancel = () => {
//     setFormData(user); // Revert changes
//     setIsEditing(false);
//   };
//   const handleLogout = async () => {
//     console.log("signing out...");
//     // alert("Logged out successfully!");
//     console.log(path.api.auth + "/signout");

//     try {
//       //TODO: call signout API
//       localStorage.removeItem("username");
//       localStorage.removeItem("accessToken");

//       await new Promise((r) => setTimeout(r, 1500));
//       window.location.href = "/";

//       await axios.post(path.api.auth + "/signout", {
//         // "/auth/signout"
//         headers: { "Content-Type": "application/json" },
//         withCredentials: true,
//       });

//       // Clear local storage/cookies for user session

//       // Redirect the user to the home page or login page
//     } catch (error) {
//       console.error("Logout failed:", error);
//       // Even if the API call fails, often we clear the local session for security
//       localStorage.removeItem("username");
//       localStorage.removeItem("accessToken");

//       window.location.href = "/";
//     }
//   };
//   useEffect(() => {
//     // navigate to login if no access token
//     if (!localStorage.getItem("accessToken")) {
//       window.location.href = "/auth/signin";
//     }
//   }, []);

//   return (
//     <div className="profile-container rounded-xl bg-white p-8 shadow-xl w-full max-w-2xl mx-auto my-8">
//       <div className="text-3xl font-bold text-center mb-8 text-gray-800">
//         Hello {user.firstName}!
//       </div>

//       <div className="flex flex-col items-center mb-8">
//         <Image
//           width={128}
//           height={128}
//           src={user.profilePicture}
//           alt="Profile"
//           className="w-32 h-32 rounded-full object-cover border-4 border-blue-200 mb-4 shadow-sm"
//         />
//         {isEditing ? (
//           <input
//             type="text"
//             name="profilePicture"
//             value={formData.profilePicture}
//             onChange={handleChange}
//             className="block w-full max-w-sm rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out text-sm text-center"
//             placeholder="Image URL"
//           />
//         ) : (
//           <div className="text-xl font-semibold text-gray-800">
//             {user.username}
//           </div>
//         )}
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//         {/* Username */}
//         <div className="detail-item">
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Username
//           </label>
//           {isEditing ? (
//             <input
//               type="text"
//               name="username"
//               value={formData.username}
//               onChange={handleChange}
//               className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
//             />
//           ) : (
//             <p className="p-2 rounded-lg bg-gray-50 text-gray-900">
//               {user.username}
//             </p>
//           )}
//         </div>

//         {/* Email */}
//         <div className="detail-item">
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Email
//           </label>
//           {isEditing ? (
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
//             />
//           ) : (
//             <p className="p-2 rounded-lg bg-gray-50 text-gray-900">
//               {user.email}
//             </p>
//           )}
//         </div>

//         {/* Suggested: First Name */}
//         <div className="detail-item">
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             First Name
//           </label>
//           {isEditing ? (
//             <input
//               type="text"
//               name="firstName"
//               value={formData.firstName}
//               onChange={handleChange}
//               className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
//             />
//           ) : (
//             <p className="p-2 rounded-lg bg-gray-50 text-gray-900">
//               {user.firstName}
//             </p>
//           )}
//         </div>

//         {/* Suggested: Last Name */}
//         <div className="detail-item">
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Last Name
//           </label>
//           {isEditing ? (
//             <input
//               type="text"
//               name="lastName"
//               value={formData.lastName}
//               onChange={handleChange}
//               className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
//             />
//           ) : (
//             <p className="p-2 rounded-lg bg-gray-50 text-gray-900">
//               {user.lastName}
//             </p>
//           )}
//         </div>

//         {/* Suggested: Bio */}
//         <div className="detail-item md:col-span-2">
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Bio
//           </label>
//           {isEditing ? (
//             <textarea
//               name="bio"
//               value={formData.bio}
//               onChange={handleChange}
//               rows={3}
//               className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
//             ></textarea>
//           ) : (
//             <p className="p-2 rounded-lg bg-gray-50 text-gray-900">
//               {user.bio}
//             </p>
//           )}
//         </div>

//         {/* Suggested: Location */}
//         <div className="detail-item">
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Location
//           </label>
//           {isEditing ? (
//             <input
//               type="text"
//               name="location"
//               value={formData.location}
//               onChange={handleChange}
//               className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
//             />
//           ) : (
//             <p className="p-2 rounded-lg bg-gray-50 text-gray-900">
//               {user.location}
//             </p>
//           )}
//         </div>

//         {/* Suggested: Member Since */}
//         <div className="detail-item">
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Member Since
//           </label>
//           <p className="p-2 rounded-lg bg-gray-50 text-gray-900">
//             {user.memberSince}
//           </p>
//         </div>
//       </div>

//       <div className="flex justify-end space-x-4">
//         {isEditing ? (
//           <>
//             <button
//               onClick={handleCancel}
//               className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition duration-200 ease-in-out"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleSave}
//               className="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition duration-200 ease-in-out shadow-md"
//             >
//               Save Changes
//             </button>
//           </>
//         ) : (
//           <>
//             {/* NEW LOGOUT BUTTON */}
//             <button
//               onClick={handleLogout}
//               className="px-6 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-200 transition duration-200 ease-in-out shadow-md"
//             >
//               Logout
//             </button>
//             <button
//               onClick={() => setIsEditing(true)}
//               className="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition duration-200 ease-in-out shadow-md"
//             >
//               Edit Profile
//             </button>
//           </>
//         )}
//       </div>

//       <div className="back-home mt-8 text-center text-sm">
//         <a
//           href={"/"}
//           className="link text-gray-500 hover:text-blue-600 hover:underline transition duration-150 ease-in-out"
//         >
//           Return to Home
//         </a>
//       </div>
//     </div>
//   );
// };
const ProfilePage = () => {
  return (
    <div className="profile-container rounded-xl bg-white p-8 shadow-xl w-full max-w-2xl mx-auto my-8">
      <div className="text-3xl font-bold text-center mb-8 text-gray-800">
        Profile Page Coming Soon!
      </div>
    </div>
  );
};
export default ProfilePage;
