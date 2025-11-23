import Link from "next/link";
import path from "../utils/path";

const NavList = [
  { href: path.home, text: "Home" },
  { href: path.aboutus, text: "About Us" },
  { href: path.contacts, text: "Contact" },
  { href: "/feedback", text: "Feedback" },
  // { href: "/auth/signup", text: "Sign Up" },
  { href: "/auth/signin", text: "Sign In" },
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
  return (
    <>
      <div className="absolute w-full btn-group flex gap-4 p-4 bg-gray-200 dark:bg-gray-800">
        {NavList.map(({ href, text }) => (
          <NavItem key={href} href={href} text={text} />
        ))}
      </div>
    </>
  );
};
