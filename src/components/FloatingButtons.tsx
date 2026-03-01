"use client";

import { Phone, ShoppingCart, ChevronUp } from "lucide-react";

export default function FloatingButtons() {
  return (
    <div className="fixed right-5 lg:right-7 bottom-5 lg:bottom-7 flex flex-col gap-3 z-50">
      <a
        href="tel:000-0000-0000"
        className="w-[52px] h-[52px] rounded-2xl bg-green flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.18)] transition-all"
        aria-label="전화하기"
      >
        <Phone size={22} className="text-white" />
      </a>
      <button
        className="w-[52px] h-[52px] rounded-2xl bg-rose flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.18)] transition-all"
        aria-label="장바구니"
      >
        <ShoppingCart size={22} className="text-white" />
      </button>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="w-[52px] h-[52px] rounded-2xl bg-white flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.18)] transition-all"
        aria-label="맨 위로"
      >
        <ChevronUp size={22} className="text-charcoal" />
      </button>
    </div>
  );
}
