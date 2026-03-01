"use client";

import { useState, useEffect, useRef } from "react";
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
  const [animKey, setAnimKey] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setAnimKey((k) => k + 1);
    }, 6000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goTo = (idx: number) => {
    if (idx === current) return;
    setCurrent(idx);
    setAnimKey((k) => k + 1);
    resetTimer();
  };

  const next = () => goTo((current + 1) % slides.length);
  const prev = () => goTo((current - 1 + slides.length) % slides.length);

  const slide = slides[current];

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Images - 전체 화면 */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === current ? "opacity-100 z-[1]" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={s.image}
            alt={s.title.join(" ")}
            fill
            priority={i === 0}
            className="object-cover scale-105"
            sizes="100vw"
          />
          {/* 좌측 그라데이션 오버레이 */}
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
        </div>
      ))}

      {/* Content - 중앙 정렬된 컨테이너 */}
      <div className="relative z-10 h-full flex items-center">
        <div className="w-full max-w-[1400px] mx-auto px-6 lg:px-16">
          <div
            key={animKey}
            className="max-w-[640px] hero-slide-in"
          >
            <div className="inline-block px-5 py-2 bg-white/15 backdrop-blur-md rounded-full text-xs font-semibold tracking-widest text-white/90 border border-white/20 mb-8">
              {slide.badge}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-black leading-[1.2] text-white mb-6 tracking-tight drop-shadow-lg">
              {slide.title[0]}
              <br />
              <span className="text-rose-light">{slide.title[1]}</span>
            </h1>
            <p className="text-base lg:text-lg leading-relaxed text-white/80 font-light mb-4 whitespace-pre-line">
              {slide.desc}
            </p>
            <p className="text-[15px] text-white font-semibold mb-10">
              {slide.price}
            </p>
            <Link
              href={slide.link}
              className="inline-flex items-center gap-3 px-10 py-[18px] bg-white text-charcoal rounded-full text-[15px] font-semibold hover:bg-rose hover:text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(0,0,0,0.3)] group"
            >
              {slide.linkText}
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pb-10 flex items-center justify-between">
          {/* Indicators */}
          <div className="flex items-center gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="group flex items-center gap-2"
                aria-label={`슬라이드 ${i + 1}`}
              >
                <div
                  className={`h-[3px] rounded-full transition-all duration-500 ${
                    i === current ? "w-12 bg-white" : "w-6 bg-white/30 group-hover:bg-white/60"
                  }`}
                />
              </button>
            ))}
            <span className="ml-3 text-xs text-white/50 font-medium tabular-nums">
              {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          {/* Arrows */}
          <div className="flex gap-2">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center hover:bg-white/25 transition-all"
              aria-label="이전 슬라이드"
            >
              <ChevronLeft size={20} className="text-white" />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center hover:bg-white/25 transition-all"
              aria-label="다음 슬라이드"
            >
              <ChevronRight size={20} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
