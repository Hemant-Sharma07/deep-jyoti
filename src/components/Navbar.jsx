import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { to: "/", text: "Home" },
    { to: "/about", text: "About" },
    { to: "/products", text: "Products" },
    { to: "/contact", text: "Contact" },
  ];

  // Close menu when clicking outside or on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      // Save current scroll position
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
      document.body.style.overflowX = "hidden";

      document.addEventListener("keydown", handleEscape);

      // Store scroll position for restoration
      document.body.dataset.scrollY = scrollY;
    } else {
      // Restore scroll position
      const scrollY = document.body.dataset.scrollY || 0;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      document.body.style.overflowX = "hidden";
      document.body.style.overflowY = "auto";

      // Restore scroll position
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY, 10));
      }
      delete document.body.dataset.scrollY;
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      if (!isMenuOpen) {
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        document.body.style.overflow = "";
        document.body.style.overflowX = "hidden";
        document.body.style.overflowY = "auto";
      }
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="bg-white fixed w-full z-30 top-0 start-0 border-b border-violet-200 overflow-x-hidden">
        <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-3 sm:p-4">
          <Link
            to="/"
            className="flex items-center space-x-2 sm:space-x-3 rtl:space-x-reverse shrink-0"
          >
            <img
              src="/d_logo.png"
              className="object-contain h-10 sm:h-14 w-auto"
              alt="Deep Jyoti Logo"
            />
          </Link>
          <div className="inline-flex md:order-2 space-x-2 sm:space-x-3 md:space-x-0 rtl:space-x-reverse shrink-0">
            <Link
              to="/contact"
              className="hidden md:inline-block text-white bg-violet-800 hover:bg-violet-700 box-border border border-transparent focus:ring-4 focus:ring-violet-300 shadow-sm font-medium leading-5 rounded-md text-sm px-3 py-2 focus:outline-none transition-colors duration-300"
            >
              Make Order
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 w-9 h-9 text-sm text-violet-700 rounded-lg md:hidden hover:bg-violet-100 hover:text-violet-900 focus:outline-none focus:ring-2 focus:ring-violet-300 transition-colors duration-300 z-40 relative shrink-0"
              aria-controls="navbar-cta"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                    d="M5 7h14M5 12h14M5 17h14"
                  />
                </svg>
              )}
            </button>
          </div>
          {/* Desktop Navigation */}
          <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1">
            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-violet-200 rounded-lg bg-violet-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      isActive
                        ? "block py-2 px-3 text-white bg-violet-600 rounded-lg md:bg-transparent md:text-violet-700 md:p-0 md:font-semibold"
                        : "block py-2 px-3 text-violet-900 rounded-lg hover:bg-violet-100 md:hover:bg-transparent md:border-0 md:hover:text-violet-700 md:p-0"
                    }
                  >
                    {link.text}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={closeMenu}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      </div>

      {/* Mobile Side Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-linear-to-br from-violet-900 via-purple-900 to-indigo-900 shadow-2xl z-50 md:hidden transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Menu Header with Logo and Close Button */}
        <div className="flex items-center justify-between p-6 border-b border-violet-700">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center space-x-3"
          >
            <img
              src="/d_logo.png"
              className="object-contain h-12"
              alt="Deep Jyoti Logo"
            />
          </Link>
          <button
            type="button"
            onClick={closeMenu}
            className="p-2 text-violet-200 hover:text-white hover:bg-violet-800 rounded-lg transition-colors duration-300"
            aria-label="Close menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col p-6 space-y-2 h-[calc(100vh-96px)] overflow-y-auto">
          {navLinks.map((link, index) => (
            <NavLink
              key={index}
              to={link.to}
              onClick={closeMenu}
              className={({ isActive }) =>
                `block px-4 py-4 rounded-lg text-white font-medium transition-all duration-300 transform hover:scale-105 ${
                  isActive
                    ? "bg-violet-700 shadow-lg border-l-4 border-white"
                    : "hover:bg-violet-800/50 hover:border-l-4 hover:border-violet-300"
                }`
              }
            >
              <span className="flex items-center space-x-3">
                <span className="text-lg">{link.text}</span>
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Menu Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-violet-700 bg-violet-950/50">
          <p className="text-violet-300 text-sm text-center">
            Deep Jyoti Aggrabatti
          </p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
