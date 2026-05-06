import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-slate-800 text-slate-300 text-xs">
      <div className="container mx-auto px-4 flex items-center justify-between h-8 max-w-7xl">
        <div className="flex items-center gap-1">
          <Link href="#" className="hover:text-white transition-colors">
            FAQs
          </Link>
          <span className="mx-1 text-slate-500">|</span>
          <Link href="#" className="hover:text-white transition-colors">
            Help
          </Link>
          <span className="mx-1 text-slate-500">|</span>
          <Link href="#" className="hover:text-white transition-colors">
            Support
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href="#" aria-label="Facebook" className="hover:text-white transition-colors">
            <Facebook size={13} />
          </Link>
          <Link href="#" aria-label="Twitter" className="hover:text-white transition-colors">
            <Twitter size={13} />
          </Link>
          <Link href="#" aria-label="LinkedIn" className="hover:text-white transition-colors">
            <Linkedin size={13} />
          </Link>
          <Link href="#" aria-label="Instagram" className="hover:text-white transition-colors">
            <Instagram size={13} />
          </Link>
          <Link href="#" aria-label="YouTube" className="hover:text-white transition-colors">
            <Youtube size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
}
