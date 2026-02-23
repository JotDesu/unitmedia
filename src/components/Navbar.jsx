import React, { useState } from "react";
import logo from "../assets/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-blue-900/60 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Logo Unit Media Informasi"
              className="h-9 w-auto"
            />
            <span className="text-yellow-500 font-bold text-base sm:text-lg md:text-2xl">
              Unit<span className="text-white"> Media Informasi</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 text-base">
            <a href="#" className="text-white hover:text-yellow-400 font-bold">
              Home
            </a>
            <a
              href="#about"
              className="text-white hover:text-yellow-400 font-bold"
            >
              About
            </a>
            <a
              href="#activity"
              className="text-white hover:text-yellow-400 font-bold"
            >
              Activity
            </a>
            <a
              href="#contact"
              className="text-white hover:text-yellow-400 font-bold"
            >
              Contact
            </a>
          </nav>

          {/* Hamburger Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              // Icon X
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              // Icon Hamburger
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation (Toggle) */}
        {isOpen && (
          <div className="mt-4 md:hidden flex flex-col gap-4 pb-4 border-t border-white/10 pt-4">
            <a href="#" className="text-white hover:text-yellow-400 font-bold">
              Home
            </a>
            <a
              href="#about"
              className="text-white hover:text-yellow-400 font-bold"
            >
              About
            </a>
            <a
              href="#activity"
              className="text-white hover:text-yellow-400 font-bold"
            >
              Activity
            </a>
            <a
              href="#contact"
              className="text-white hover:text-yellow-400 font-bold"
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
