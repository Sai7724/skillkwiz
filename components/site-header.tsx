"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 h-[72px]">
        {/* Logo - full SkillKwiz lockup (icon + wordmark) from Logo Information */}
        <Link
          href="/"
          className="flex items-center shrink-0"
          aria-label="SkillKwiz - Home"
        >
          <Image
            src="/images/skillkwizz_logo.png"
            alt="SkillKwiz - How much do you know?"
            width={768}
            height={189}
            priority
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative group px-3 lg:px-4 py-2 text-sm lg:text-base font-medium transition-colors ${
                pathname === link.href
                  ? "text-[#f73e5d]"
                  : "text-[#00418d] hover:text-[#f73e5d]"
              }`}
            >
              <span>{link.label}</span>
              <span
                className={`absolute left-3 right-3 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#00418d] to-[#f6c648] transition-transform duration-300 origin-left ${
                  pathname === link.href
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Sign In / Sign Up */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <Link
            href="/services"
            className="px-4 py-2 text-sm lg:text-base font-medium text-[#00418d] hover:text-[#f73e5d] transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/#signup"
            className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-5 py-2.5 rounded-full text-sm lg:text-base font-medium hover:bg-[#d92f4c] transition-colors"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#00418d] focus:outline-none z-20 p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden flex flex-col items-stretch bg-white border-t border-gray-100 shadow-lg px-4 py-3 gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className={`py-2.5 px-3 rounded-md text-base font-medium ${
                pathname === link.href
                  ? "text-[#f73e5d] bg-pink-50"
                  : "text-[#00418d]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-2 pt-2 pb-1">
            <Link
              href="/services"
              onClick={() => setIsMenuOpen(false)}
              className="flex-1 text-center px-4 py-2.5 rounded-full border border-[#00418d] text-[#00418d] font-medium"
            >
              Sign In
            </Link>
            <Link
              href="/#signup"
              onClick={() => setIsMenuOpen(false)}
              className="flex-1 text-center px-4 py-2.5 rounded-full bg-[#f73e5d] text-white font-medium"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
