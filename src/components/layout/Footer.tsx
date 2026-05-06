import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";

const quickLinks = [
  "Home",
  "Our Shop",
  "Shop Detail",
  "Shopping Cart",
  "Checkout",
  "Contact Us",
];

export function Footer() {
  return (
    <footer className="bg-brand-purple-dark text-slate-300">
      {/* Main footer */}
      <div className="container mx-auto px-4 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand & contact */}
          <div>
            <span className="font-lexend font-bold text-xl text-white tracking-tight">
              Nu<span className="text-brand-teal">Skin</span>
              <span className="text-brand-teal">.</span>
            </span>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 max-w-xs">
              Dolore erat dolor sit lorem vero amet. Sed sit lorem magna, ipsum
              no sit erat lorem et magna ipsum dolore amet erat.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0 text-brand-teal" />
                <span>123 Street, New York, USA</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="flex-shrink-0 text-brand-teal" />
                <span>info@example.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="flex-shrink-0 text-brand-teal" />
                <span>+012 345 67890</span>
              </li>
            </ul>
          </div>

          {/* Quick Links col 1 */}
          <div>
            <h3 className="font-lexend font-semibold text-white text-sm mb-4 uppercase tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1"
                  >
                    <span className="text-brand-teal">›</span>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links col 2 */}
          <div>
            <h3 className="font-lexend font-semibold text-white text-sm mb-4 uppercase tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1"
                  >
                    <span className="text-brand-teal">›</span>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-700">
        <div className="container mx-auto px-4 max-w-7xl py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-slate-400">Your Site Name</span>. All Rights
            Reserved. Designed by{" "}
            <span className="text-slate-400">HTML Codex</span>
          </p>
          <p>
            Distributed By{" "}
            <Link href="#" className="text-brand-teal hover:underline">
              ThemeWagon
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
