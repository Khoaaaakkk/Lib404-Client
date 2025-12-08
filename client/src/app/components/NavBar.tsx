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

const NavItem = ({
  href,
  text,
  onClick,
}: {
  href: string;
  text: string;
  onClick?: () => void;
}) => {
  return (
    <Link
      href={`${href}`}
      onClick={onClick}
      className="text-blue-800 hover:text-blue-600 transition duration-150 ease-in-out font-medium"
    >
      {text}
    </Link>
  );
};

// Mobile Nav Item with larger tap area
const MobileNavItem = ({
  href,
  text,
  onClick,
}: {
  href: string;
  text: string;
  onClick?: () => void;
}) => {
  return (
    <Link
      href={`${href}`}
      onClick={onClick}
      className="block w-full py-3 px-4 text-blue-800 hover:bg-blue-50 hover:text-blue-600 transition duration-150 ease-in-out font-medium rounded-lg"
    >
      {text}
    </Link>
  );
};

export const NavBar = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // This check is good practice for client-side storage access
    if (
      typeof window !== "undefined" &&
      sessionStorage.getItem("accessToken")
    ) {
      setIsAuthenticated(true);
    }
  }, []);

  // Close menu when clicking outside or on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="w-full bg-blue-100 shadow-md relative">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
        {/* Logo / Project Name - Left Side */}
        <Link href={path.home} className="flex items-center gap-2">
          <span className="text-xl sm:text-2xl font-bold text-blue-700 hover:text-blue-600 transition duration-150">
            Lib404
          </span>
        </Link>

        {/* Desktop Navigation Items - Hidden on mobile */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          {NavList.map(({ href, text }) => (
            <NavItem key={href} href={href} text={text} />
          ))}

          {/* Sign In/Profile Button */}
          {!isAuthenticated ? (
            <Link
              href="/auth/signin"
              className="ml-2 lg:ml-4 px-4 lg:px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-150 ease-in-out font-semibold shadow-md text-sm lg:text-base"
            >
              Sign In
            </Link>
          ) : (
            <Link
              href="/profile"
              className="ml-2 lg:ml-4 px-4 lg:px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-150 ease-in-out font-semibold shadow-md text-sm lg:text-base"
            >
              Profile
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-blue-200 transition-colors duration-200"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6 text-blue-800"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu - Animated dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-4 space-y-1 bg-blue-50 border-t border-blue-200">
          {NavList.map(({ href, text }) => (
            <MobileNavItem
              key={href}
              href={href}
              text={text}
              onClick={closeMenu}
            />
          ))}

          {/* Mobile Sign In/Profile Button */}
          {!isAuthenticated ? (
            <Link
              href="/auth/signin"
              onClick={closeMenu}
              className="block w-full mt-2 px-4 py-3 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 transition duration-150 ease-in-out font-semibold shadow-md"
            >
              Sign In
            </Link>
          ) : (
            <Link
              href="/profile"
              onClick={closeMenu}
              className="block w-full mt-2 px-4 py-3 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 transition duration-150 ease-in-out font-semibold shadow-md"
            >
              Profile
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};
