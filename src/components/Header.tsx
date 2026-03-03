"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SITE, NAV_ITEMS } from "@/lib/constants";
import { Phone, Menu, X, LogIn, LogOut, Shield, ShoppingBag } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/lib/cart-context";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = useSession();
  const { totalItems, openDrawer } = useCart();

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
      <div className="flex items-center gap-3 lg:gap-5">
        <span className="hidden sm:flex items-center gap-1.5 text-[13px] text-warm-gray">
          <Phone size={14} />
          {SITE.phone}
        </span>

        {/* Auth UI */}
        {session?.user ? (
          <div className="hidden sm:flex items-center gap-3">
            {session.user.role === "admin" && (
              <Link
                href="/admin"
                className="flex items-center gap-1 text-[13px] text-warm-gray hover:text-rose transition-colors"
              >
                <Shield size={14} />
                Admin
              </Link>
            )}
            <span className="text-[13px] text-charcoal font-medium">
              {session.user.name ?? "회원"}
            </span>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="flex items-center gap-1 text-[13px] text-warm-gray hover:text-rose transition-colors"
            >
              <LogOut size={14} />
              로그아웃
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="hidden sm:flex items-center gap-1 text-[13px] text-warm-gray hover:text-rose transition-colors"
          >
            <LogIn size={14} />
            로그인
          </Link>
        )}

        {/* Cart icon */}
        <button
          onClick={openDrawer}
          className="relative p-2 text-charcoal hover:text-rose transition-colors"
          aria-label="장바구니"
        >
          <ShoppingBag size={20} />
          {totalItems > 0 && (
            <span
              data-testid="cart-badge"
              className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-rose text-white text-[10px] font-bold leading-none"
            >
              {totalItems > 99 ? "99+" : totalItems}
            </span>
          )}
        </button>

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

            {/* Mobile cart */}
            <button
              onClick={() => {
                setMenuOpen(false);
                openDrawer();
              }}
              className="py-3 px-4 text-[15px] font-medium text-charcoal hover:text-rose hover:bg-light-gray rounded-xl transition-all text-left flex items-center gap-2"
            >
              <ShoppingBag size={16} />
              장바구니
              {totalItems > 0 && (
                <span className="ml-auto min-w-[20px] h-[20px] px-1 flex items-center justify-center rounded-full bg-rose text-white text-[11px] font-bold">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile auth */}
            {session?.user ? (
              <>
                {session.user.role === "admin" && (
                  <Link
                    href="/admin"
                    onClick={() => setMenuOpen(false)}
                    className="py-3 px-4 text-[15px] font-medium text-rose hover:bg-light-gray rounded-xl transition-all flex items-center gap-2"
                  >
                    <Shield size={16} />
                    Admin
                  </Link>
                )}
                <button
                  onClick={() => { setMenuOpen(false); signOut({ callbackUrl: "/" }); }}
                  className="py-3 px-4 text-[15px] font-medium text-warm-gray hover:text-rose hover:bg-light-gray rounded-xl transition-all text-left flex items-center gap-2"
                >
                  <LogOut size={16} />
                  로그아웃 ({session.user.name ?? "회원"})
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="py-3 px-4 text-[15px] font-medium text-charcoal hover:text-rose hover:bg-light-gray rounded-xl transition-all flex items-center gap-2"
              >
                <LogIn size={16} />
                로그인
              </Link>
            )}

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
