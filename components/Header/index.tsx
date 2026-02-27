import Link from "next/link";
import React, { useState } from "react";
import { MenuItems } from "@/data/header";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-white/85 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-[78px]">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-11 w-11 rounded-full border border-gray-200 bg-white flex items-center justify-center shadow-sm overflow-hidden transition group-hover:shadow-md">
              <img
                src="/logos/klogo.webp"
                className="h-8 w-8 object-contain"
                alt="THE KARAT GROUP INTERNATIONAL logo"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-900 tracking-tight leading-none">THE KARAT GROUP INTERNATIONAL</span>
              <span className="text-[11px] text-gray-500 mt-1">Business Consulting</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-border bg-white/70 px-2 py-2 shadow-sm">
            {MenuItems.map((item) => (
              <Link
                key={item.menu}
                href={item.url}
                className="rounded-full px-4 py-2 text-sm font-medium text-gray-700 hover:bg-sand hover:text-ink transition"
              >
                {item.menu}
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden md:inline-flex button-primary text-sm px-6 py-2.5"
            >
              Get Started
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-gray-600" />
              ) : (
                <Menu className="h-6 w-6 text-gray-600" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-border bg-white/95 backdrop-blur-xl"
        >
          <div className="max-w-6xl mx-auto px-6 py-6">
            <nav className="flex flex-col gap-2">
              {MenuItems.map((item) => (
                <Link
                  key={item.menu}
                  href={item.url}
                  className="block rounded-xl px-4 py-3 text-base font-semibold text-gray-800 hover:bg-sand"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.menu}
                </Link>
              ))}
            </nav>
            <Link
              href="/contact"
              className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
