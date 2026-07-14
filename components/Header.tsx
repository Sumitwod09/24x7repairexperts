"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile drawer menu when pathname changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Navigation Top Bar Header Component */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link className="flex items-center space-x-2 text-slate-950 hover:opacity-90 shrink-0" href="/">
            <div className="bg-blue-600 w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-white flex items-center justify-center font-bold text-sm sm:text-base shrink-0">
              24
            </div>
            <span className="font-bold text-sm sm:text-base tracking-tight text-slate-900">
              24x7 <span className="text-blue-600">Customer Service</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors" href="/">
              Home
            </Link>
            <Link className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors" href="/services">
              Services
            </Link>
            <Link className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors" href="/#about">
              About
            </Link>
            <Link
              className="inline-flex items-center justify-center bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold py-2 px-5 rounded transition-all shadow-sm"
              href="/callnow"
            >
              Call Now
            </Link>
          </nav>

          {/* Mobile Hamburger Trigger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-1.5 text-slate-600 hover:text-slate-950 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Backdrop for Mobile Slide-in Menu */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-40 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Slide-in Drawer Container */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-72 bg-white shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <Link onClick={() => setIsOpen(false)} className="flex items-center space-x-2" href="/">
              <div className="bg-blue-600 w-8 h-8 rounded-lg text-white flex items-center justify-center font-bold text-sm shrink-0">
                24
              </div>
              <span className="font-bold text-sm text-slate-900">24x7 Customer Service</span>
            </Link>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-slate-400 hover:text-slate-950 focus:outline-none"
              aria-label="Close menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col space-y-4">
            <Link
              onClick={() => setIsOpen(false)}
              className="text-sm font-semibold text-slate-700 hover:text-blue-600 py-1 transition-colors"
              href="/"
            >
              Home
            </Link>
            <Link
              onClick={() => setIsOpen(false)}
              className="text-sm font-semibold text-slate-700 hover:text-blue-600 py-1 transition-colors"
              href="/services"
            >
              Services
            </Link>
            <Link
              onClick={() => setIsOpen(false)}
              className="text-sm font-semibold text-slate-700 hover:text-blue-600 py-1 transition-colors"
              href="/#about"
            >
              About
            </Link>
          </nav>
        </div>

        <div className="border-t border-slate-100 pt-4 space-y-3">
          <Link
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-3 rounded-xl transition-all shadow-md"
            href="/callnow"
          >
            Call Now
          </Link>
          <a
            href="tel:18002025080"
            className="flex items-center justify-center w-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-sm py-3 rounded-xl transition-all"
          >
            Direct Dialer
          </a>
        </div>
      </div>
    </>
  );
}
