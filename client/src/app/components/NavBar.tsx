"use client";
import Link from "next/link";
import path from "../utils/path";
import { useEffect, useState } from "react";
const NavList = [
  { href: path.home, text: "Home" },
  { href: path.aboutus, text: "About Us" },
  { href: path.contacts, text: "Contact" },
  { href: "/feedback", text: "Feedback" },
  // { href: "/auth/signup", text: "Sign Up" },
  // { href: "/auth/signin", text: "Sign In" },
];

const NavItem = ({ href, text }: { href: string; text: string }) => {
  return (
    <Link
      href={`${href}`}
      className="text-gray-800 dark:text-gray-200 hover:underline"
    >
      {text}
    </Link>
  );
};

export const NavBar = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined" && localStorage.getItem("accessToken")) {
      setIsAuthenticated(true);
    }
  }, []);
  return (
    <>
      <div className=" w-full btn-group flex gap-4 p-4 bg-gray-200 dark:bg-gray-800">
        {NavList.map(({ href, text }) => (
          <NavItem key={href} href={href} text={text} />
        ))}
        {!isAuthenticated ? (
          <NavItem key="/auth/signin" href="/auth/signin" text="Sign In" />
        ) : (
          <NavItem key="/profile" href="/profile" text="Profile" />
        )}
      </div>
    </>
  );
};
