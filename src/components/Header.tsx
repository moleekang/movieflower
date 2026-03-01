"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SITE, NAV_ITEMS } from "@/lib/constants";
import { Phone, Menu, X } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-6 lg:px-12 flex items-center justify-between transition-all duration-300 ${
        scrolled
          ? "h-17 bg-cream/90 backdrop-blur-xl shadow-[0_2px_30px_rgba(0,0,0,0.06)]"
          : "h-20 bg-cream/85 backdrop-blur-xl"
      } border-b border-gold/15`}
    >
      {/* Logo */}
      <Link href="/" className="flex flex-col gap-0.5">
        <span className="text-[22px] font-bold text-charcoal tracking-tight">
          무비<span className="text-rose">플라워</span>
        </span>
        <span className="text-[10px] tracking-[3px] text-gold font-medium uppercase">
          Movie Flower
        </span>
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden lg:flex items-center gap-8">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="relative text-sm font-medium text-charcoal py-1 hover:text-rose transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-rose after:transition-all hover:after:w-full"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-4 lg:gap-6">
        <span className="hidden sm:flex items-center gap-1.5 text-[13px] text-warm-gray">
          <Phone size={14} />
          {SITE.phone}
        </span>
        <Link
          href="/order"
          className="hidden sm:block px-7 py-2.5 bg-rose text-white rounded-full text-[13px] font-semibold hover:bg-rose-dark transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(196,114,127,0.35)]"
        >
          빠른 주문
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden p-2 text-charcoal"
          aria-label="메뉴 열기"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-xl lg:hidden border-t border-light-gray">
          <nav className="flex flex-col p-6 gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 px-4 text-[15px] font-medium text-charcoal hover:text-rose hover:bg-light-gray rounded-xl transition-all"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/order"
              onClick={() => setMenuOpen(false)}
              className="mt-4 py-3 text-center bg-rose text-white rounded-full font-semibold"
            >
              빠른 주문
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
