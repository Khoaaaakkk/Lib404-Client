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
      className="text-blue-800 hover:text-blue-600 transition duration-150 ease-in-out font-medium"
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
    <nav className="w-full flex items-center justify-between px-6 py-4 bg-blue-100 shadow-md">
      {/* Logo / Project Name - Left Side */}
      <Link href={path.home} className="flex items-center gap-2">
        <span className="text-2xl font-bold text-blue-700 hover:text-blue-600 transition duration-150">
          Lib404
        </span>
      </Link>

      {/* Navigation Items - Right Side */}
      <div className="flex items-center gap-6">
        {NavList.map(({ href, text }) => (
          <NavItem key={href} href={href} text={text} />
        ))}

        {/* Sign In/Profile Button - Distinct styling */}
        {!isAuthenticated ? (
          <Link
            key="/auth/signin"
            href="/auth/signin"
            className="ml-4 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-150 ease-in-out font-semibold shadow-md"
          >
            Sign In
          </Link>
        ) : (
          <Link
            key="/profile"
            href="/profile"
            className="ml-4 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-150 ease-in-out font-semibold shadow-md"
          >
            Profile
          </Link>
        )}
      </div>
    </nav>
  );
};
