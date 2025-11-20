import Link from "next/link";

const NavList = [
  { href: "/signup", text: "sign up" },
  { href: "/signin", text: "sign in" },
];

const NavItem = ({ href, text }: { href: string; text: string }) => {
  return (
    <Link
      href={`/auth/${href}`}
      className="text-gray-800 dark:text-gray-200 hover:underline"
    >
      {text}
    </Link>
  );
};

export const NavBar = () => {
  return (
    <>
      <div className="btn-group flex gap-4 p-4 bg-gray-200 dark:bg-gray-800">
        {NavList.map(({ href, text }) => (
          <NavItem key={href} href={href} text={text} />
        ))}
      </div>
    </>
  );
};
