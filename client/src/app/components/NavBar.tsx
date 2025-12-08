"use client";
import Link from "next/link";
import path from "../utils/path";
import { useEffect, useState } from "react";

const NavList = [
  { href: path.home, text: "Home" },
  { href: path.aboutus, text: "About Us" },
  { href: path.contacts, text: "Contact" },
  { href: path.feedback, text: "Feedback" },
];

const NavItem = ({ href, text }: { href: string; text: string }) => {
  return (
    <Link
      href={`${href}`}
      // Updated styling for link items
      className="text-white hover:text-blue-200 transition duration-150 ease-in-out font-medium"
    >
      {text}
    </Link>
  );
};

export const NavBar = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // This check is good practice for client-side storage access
    if (
      typeof window !== "undefined" &&
      sessionStorage.getItem("accessToken")
    ) {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <>
      <div className="w-full flex gap-6 items-center p-4 bg-blue-500 dark:bg-blue-800 shadow-lg">
        {NavList.map(({ href, text }) => (
          <NavItem key={href} href={href} text={text} />
        ))}
        {/* Sign In/Profile Button (Styled slightly differently for emphasis) */}
        {!isAuthenticated ? (
          <Link
            key="/auth/signin"
            href="/auth/signin"
            className="ml-auto px-4 py-2 bg-white text-blue-500 rounded-md hover:bg-blue-100 transition duration-150 ease-in-out font-semibold"
          >
            Sign In
          </Link>
        ) : (
          <Link
            key="/profile"
            href="/profile"
            className="ml-auto px-4 py-2 bg-blue-400 text-white rounded-md hover:bg-blue-300 transition duration-150 ease-in-out font-semibold"
          >
            Profile
          </Link>
        )}
      </div>
    </>
  );
};
