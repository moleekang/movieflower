import Link from "next/link";
import { Flower2, PartyPopper, Trophy, Store, Leaf, Truck } from "lucide-react";
import FadeUp from "./FadeUp";

const items = [
  { label: "근조화환", desc: "24시간 빠른 주문", href: "/products/condolence", icon: Flower2, gradient: "from-slate-700 to-slate-500" },
  { label: "축하화환", desc: "결혼·행사·수상", href: "/products/celebration", icon: PartyPopper, gradient: "from-rose to-rose-light" },
  { label: "승진화환", desc: "취임·임직원 전달", href: "/products/promotion", icon: Trophy, gradient: "from-gold to-gold-light" },
  { label: "개업화환", desc: "개업·이전·확장", href: "/products/opening", icon: Store, gradient: "from-green to-green-light" },
  { label: "동·서양란", desc: "고급 란 배달", href: "/products/orchid", icon: Leaf, gradient: "from-purple-700 to-purple-400" },
  { label: "배송조회", desc: "실시간 위치확인", href: "/delivery", icon: Truck, gradient: "from-teal-600 to-teal-400" },
];

export default function QuickNav() {
  return (
    <div className="px-6 lg:px-12 -mt-[50px] relative z-10">
      <FadeUp>
        <div className="bg-white rounded-2xl p-6 lg:p-9 grid grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-5 shadow-[0_10px_60px_rgba(0,0,0,0.06)]">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex flex-col items-center gap-3 py-4 px-2 rounded-2xl transition-all hover:bg-light-gray hover:-translate-y-1 group"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center transition-transform group-hover:scale-110`}
                >
                  <Icon size={24} className="text-white" strokeWidth={1.5} />
                </div>
                <span className="text-sm font-semibold text-charcoal">{item.label}</span>
                <span className="text-[11px] text-warm-gray -mt-1.5">{item.desc}</span>
              </Link>
            );
          })}
        </div>
      </FadeUp>
    </div>
  );
}
