"use client";

import { useEffect, useState } from "react";

export const StickyCard = ({
  title,
  children,
  className = "",
  offsetTop = "1rem", // Distance from top when sticky
}: Readonly<{
  title?: string;
  children: React.ReactNode;
  className?: string;
  offsetTop?: string;
}>) => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Optional: Add a visual indicator when the card becomes sticky
      const scrollTop = window.scrollY;
      setIsSticky(scrollTop > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`${className} sticky bg-white shadow-2xl rounded-xl p-6 border border-gray-100 transition-all duration-300 ${
        isSticky ? "shadow-2xl" : "shadow-lg"
      }`}
      style={{ top: offsetTop }}
    >
      {title && (
        <div className="text-2xl font-bold text-center mb-4 text-gray-800">
          {title}
        </div>
      )}
      {children}
    </div>
  );
};
