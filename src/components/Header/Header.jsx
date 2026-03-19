import Link from "next/link";

function Header() {
  const navLinks = [
    {
      href: "/",
      label: "Home",
    },
    {
      href: "/pagination",
      label: "Pagination",
    },
    {
      href: "/contact",
      label: "Contact",
    },
  ];

  return (
    <header className="px-10 py-5 bg-zinc-300 flex justify-between">
      <Link href={"/"} className="text-2xl font-semibold">
        Logo
      </Link>
      <nav aria-label="Main Navigation">
        <ul className="flex items-center gap-6">
          {navLinks.map((nav) => (
            <li key={nav.label} className="text-xl hover:font-semibold">
              <Link href={nav.href}>{nav.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
