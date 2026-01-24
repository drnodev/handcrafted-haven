"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#f8f6f6] border-b border-[#221510]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          
          <Link
            href="/"
            className="text-lg font-medium text-[#221510] hover:text-[#ee5b2b] transition-colors flex items-center gap-1"
          >
           <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M11.414 10l-7.383 7.418a2.091 2.091 0 0 0 0 2.967a2.11 2.11 0 0 0 2.976 0l7.407 -7.385" />
              <path d="M18.121 15.293l2.586 -2.586a1 1 0 0 0 0 -1.414l-7.586 -7.586a1 1 0 0 0 -1.414 0l-2.586 2.586a1 1 0 0 0 0 1.414l7.586 7.586a1 1 0 0 0 1.414 0z" />
            </svg>
            Handcrafted Haven
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/products"
              className="text-[#221510] py-2 px-4 roudend-sm hover:bg-[#ee5b2b]/10 hover:text-[#ee5b2b] hover:border  transition-colors"
            >
              Browse Products
            </Link>

            <Link
              href="/auth"
              className="px-4 py-2 rounded-sm bg-[#ee5b2b] text-[#f8f6f6] hover:opacity-90 transition"
            >
              Login
            </Link>
          </div>

          {/* Mobile button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden px-3 py-2 border border-[#221510]/20 text-[#221510]"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[#221510]/10 bg-[#f8f6f6]">
          <div className="flex flex-col px-4 py-3 gap-2">
            <Link
              href="/products"
              className="px-2 py-2 text-[#221510] hover:bg-[#ee5b2b]/10 hover:text-[#ee5b2b] transition"
              onClick={() => setOpen(false)}
            >
              Browse Products
            </Link>

            <Link
              href="/auth"
              className="mt-2 w-fit px-4 py-2 bg-[#ee5b2b] text-[#f8f6f6] hover:opacity-90 transition"
              onClick={() => setOpen(false)}
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
