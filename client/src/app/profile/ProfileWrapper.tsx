// src/app/profile/ProfileWrapper.tsx (NO "use client")
import { cookies } from "next/headers";
import ProfilePage from "./page"; // Your existing Client Component

const ProfileWrapper = async () => {
  // ✅ SUCCESS: This code runs on the server and can read HttpOnly cookies
  const refreshToken = cookies().get("refreshToken")?.value;

  // Use the token to fetch initial user data securely on the server
  // (e.g., fetch user profile details, or exchange the refresh token for a short-lived access token)

  if (!refreshToken) {
    // Redirect unauthenticated user (use redirect from 'next/navigation')
    // redirect('/auth/signin');
  }

  // Pass the (non-HttpOnly) initial data or status down to the Client Component
  // DO NOT PASS THE REFRESH TOKEN ITSELF
  const initialUserData = {
    cookiesPresent: !!refreshToken,
    // other user data fetched securely on the server
  };
  console.log("ProfileWrapper - initialUserData:", initialUserData);
  return <ProfilePage initialData={initialUserData} />;
};

export default ProfileWrapper;
