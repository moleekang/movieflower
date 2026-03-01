"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=1920&q=80",
    badge: "2026 SPRING COLLECTION",
    title: ["봄을 담은", "축하의 마음"],
    desc: "화사한 봄꽃으로 소중한 분의 특별한 날을\n더욱 빛나게 만들어 드립니다.",
    price: "축하화환 · 봄 특별 구성 50,000원~",
    link: "/products/celebration",
    linkText: "봄 시즌 상품 보기",
  },
  {
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=1920&q=80",
    badge: "CONDOLENCE WREATH",
    title: ["마음을 전하는", "근조화환"],
    desc: "24시간 전국 어디서나 빠른 배송.\n격조 있는 화환으로 마지막 길을 함께합니다.",
    price: "근조화환 · 당일 배송 30,000원~",
    link: "/products/condolence",
    linkText: "근조화환 보기",
  },
  {
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1920&q=80",
    badge: "PREMIUM ORCHID",
    title: ["품격을 더하는", "프리미엄 란"],
    desc: "개업·승진·축하 자리에 우아함을 선물하세요.\n전문 화원에서 선별한 최고급 란.",
    price: "동·서양란 · 프리미엄 70,000원~",
    link: "/products/orchid",
    linkText: "란 컬렉션 보기",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback(
    (idx: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(idx);
      setTimeout(() => setIsTransitioning(false), 700);
    },
    [isTransitioning]
  );

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Images */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt={s.title.join(" ")}
            fill
            priority={i === 0}
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/80 to-cream/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-cream/40 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 px-6 lg:px-12 pt-20 max-w-[700px]">
        <div
          key={current}
          className="animate-[fadeSlideUp_0.6s_ease-out]"
        >
          <div className="inline-block px-5 py-2 bg-white/70 backdrop-blur-sm rounded-full text-xs font-semibold tracking-widest text-rose border border-rose/20 mb-8">
            {slide.badge}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black leading-[1.25] text-charcoal mb-6 tracking-tight">
            {slide.title[0]}
            <br />
            <span className="text-rose">{slide.title[1]}</span>
          </h1>
          <p className="text-base lg:text-[17px] leading-relaxed text-warm-gray font-light mb-4 whitespace-pre-line">
            {slide.desc}
          </p>
          <p className="text-[15px] text-charcoal font-semibold mb-10">
            {slide.price}
          </p>
          <Link
            href={slide.link}
            className="inline-flex items-center gap-3 px-10 py-[18px] bg-charcoal text-white rounded-full text-[15px] font-medium hover:bg-rose-dark transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(44,44,44,0.25)] group"
          >
            {slide.linkText}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-12 left-6 lg:left-12 z-20 flex items-center gap-4">
        {/* Indicators */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-[3px] rounded-full transition-all duration-500 ${
                i === current ? "w-10 bg-rose" : "w-5 bg-charcoal/20"
              }`}
              aria-label={`슬라이드 ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Arrows */}
      <div className="absolute bottom-12 right-6 lg:right-12 z-20 flex gap-2">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all"
          aria-label="이전 슬라이드"
        >
          <ChevronLeft size={20} className="text-charcoal" />
        </button>
        <button
          onClick={next}
          className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all"
          aria-label="다음 슬라이드"
        >
          <ChevronRight size={20} className="text-charcoal" />
        </button>
      </div>
    </section>
  );
}
