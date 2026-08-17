"use client";

import { useState, useEffect } from "react";
import { Menu, X, Dumbbell } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Programs", href: "#programs" },
    { name: "About", href: "#about" },
    { name: "Trainers", href: "#trainers" },
    { name: "Results", href: "#results" },
    { name: "Memberships", href: "#memberships" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-white/10 py-3"
          : "bg-background/70 backdrop-blur-sm border-b border-white/5 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 cursor-pointer focus:outline-none"
          >
            <Dumbbell className="h-7 w-7 text-accent" />
            <span className="font-heading text-xl sm:text-2xl font-bold tracking-wider text-white uppercase">
              Iron<span className="text-accent">Core</span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-accent font-medium transition-colors text-xs uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-accent hover:bg-accent-hover text-white px-5 py-2 rounded-full font-heading text-xs uppercase tracking-wider transition-all duration-300 transform hover:scale-105"
            >
              Free Trial
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-surface/98 backdrop-blur-xl border-b border-white/10 px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-fade-up">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-gray-300 hover:text-accent hover:bg-white/5 rounded-lg uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block text-center w-full mt-4 bg-accent hover:bg-accent-hover text-white py-3 rounded-lg font-heading text-sm uppercase tracking-wider transition-colors"
          >
            Claim Free Trial
          </a>
        </div>
      )}
    </nav>
  );
}
