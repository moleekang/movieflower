import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeUp from "./FadeUp";

export default function OrchidBanner() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px] bg-white">
      {/* Visual */}
      <div className="relative min-h-[300px] lg:min-h-[500px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=1200&q=80"
          alt="프리미엄 난"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 lg:to-white/40" />
      </div>

      {/* Content */}
      <div className="flex flex-col justify-center px-6 py-12 lg:px-20">
        <FadeUp>
          <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">
            Premium Orchid
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold leading-snug text-charcoal tracking-tight mb-6">
            동·서양란
            <br />
            프리미엄 컬렉션
          </h2>
          <p className="text-[15px] text-warm-gray leading-[1.9] mb-10">
            개업·승진·축하 자리에 품격을 더하는 동서양란.
            <br />
            화려함 속에 우아함이 담긴 란은 특별한 마음을 전하는
            <br />
            최고의 선물입니다. 무비플라워의 고급 란은 전문 화원에서
            <br />
            선별하여 당일 배송합니다.
          </p>
          <Link
            href="/products/orchid"
            className="inline-flex items-center gap-2.5 px-9 py-4 border-2 border-charcoal text-charcoal rounded-full text-sm font-semibold hover:bg-charcoal hover:text-white hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(44,44,44,0.2)] transition-all w-fit group"
          >
            란 컬렉션 보기
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
