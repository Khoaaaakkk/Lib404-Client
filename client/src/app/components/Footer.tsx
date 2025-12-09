import Link from "next/link";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gray-800 text-gray-300 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-3">
              About Lib404
            </h3>
            <p className="text-sm text-gray-400">
              Your one-stop solution for managing library resources, booking
              tables, and reserving lockers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="https://github.com/Khoaaaakkk/Lib404-Client"
                  className="hover:text-blue-400 transition duration-150"
                >
                  Source Code (Front End)
                </Link>
              </li>
              <li>
                <Link
                  href="https://github.com/Khoaaaakkk/Lib404-back-end"
                  className="hover:text-blue-400 transition duration-150"
                >
                  Source Code (Back End)
                </Link>
              </li>
              <li>
                <Link
                  href="https://app.swaggerhub.com/apis-docs/uit-773/Lib404-api/1.0.12#/"
                  className="hover:text-blue-400 transition duration-150"
                >
                  Api-docs
                </Link>
              </li>
              <li>
                <Link
                  href="https://lib404-back-end-53zq.onrender.com/"
                  className="hover:text-blue-400 transition duration-150"
                >
                  Api-Url
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-3">
              Contact Info
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Email: info@lib404.com</li>
              <li>Phone: +84 (0) 123 456 789</li>
              <li>Address: [Address to be updated]</li>
            </ul>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p className="text-sm text-gray-400">
            &copy; {currentYear} Lib404. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
