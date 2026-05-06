"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "#" },
  { label: "Shop Detail", href: "/detail" },
  { label: "Pages", href: "#", hasDropdown: true },
  { label: "Contact", href: "#" },
];

export function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="bg-white border-b border-slate-200 relative z-30">
      <div className="container mx-auto px-4 flex items-center h-11 max-w-7xl">
        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1 flex-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                "flex items-center gap-1 px-3 py-2 text-sm transition-colors hover:text-brand-purple",
                pathname === link.href
                  ? "text-brand-purple font-medium"
                  : "text-slate-700"
              )}
            >
              {link.label}
              {link.hasDropdown && <ChevronDown size={12} />}
            </Link>
          ))}
        </div>

        {/* Login / Register */}
        <div className="hidden md:flex items-center gap-1 ml-auto text-sm text-slate-600">
          <Link href="#" className="hover:text-brand-purple transition-colors px-2">
            Login
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="#" className="hover:text-brand-purple transition-colors px-2">
            Register
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden ml-auto text-slate-700 hover:text-brand-purple transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle mobile menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-3 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="py-2 text-sm text-slate-700 hover:text-brand-purple transition-colors border-b border-slate-100"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-4 pt-2 text-sm text-slate-600">
            <Link href="#" className="hover:text-brand-purple">Login</Link>
            <Link href="#" className="hover:text-brand-purple">Register</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
