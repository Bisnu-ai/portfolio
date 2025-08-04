import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navItems = ["home", "about", "skills", "projects", "education", "contact"];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black bg-opacity-80 backdrop-blur border-b border-green-400">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center text-green-400 font-mono">
        <div className="text-lg font-bold tracking-wider">~$ bisnu.dev</div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-6 text-sm">
          {navItems.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                className="hover:text-green-300 transition-all capitalize"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="focus:outline-none hover:text-green-300 transition"
            aria-label="Toggle menu"
          >
            {open ? (
              <span className="text-xl">&#10005;</span> // X icon
            ) : (
              <span className="text-xl">&#9776;</span> // Hamburger
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {open && (
        <div className="md:hidden px-6 pb-4 bg-black border-t border-green-600 animate-fade-in-down">
          <ul className="space-y-4 text-sm">
            {navItems.map((link) => (
              <li key={link}>
                <a
                  href={`#${link}`}
                  className="block text-green-400 hover:text-green-200 transition capitalize"
                  onClick={() => setOpen(false)}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
