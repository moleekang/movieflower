"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { FAQS } from "@/lib/constants";
import { ArrowLeft, ChevronDown } from "lucide-react";

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <div className="pt-20" />
      <section className="py-16 px-6 lg:px-12 bg-cream min-h-[70vh]">
        <div className="max-w-4xl mx-auto">
          <Link href="/support" className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-rose mb-8 transition-colors">
            <ArrowLeft size={16} /> 고객센터
          </Link>
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">FAQ</p>
            <h1 className="text-3xl lg:text-[40px] font-extrabold text-charcoal tracking-tight">자주 묻는 질문</h1>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden divide-y divide-light-gray">
            {FAQS.map((faq, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-light-gray/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-rose font-bold text-sm">Q</span>
                    <span className="text-[15px] font-medium text-charcoal">{faq.q}</span>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`text-warm-gray transition-transform flex-shrink-0 ${open === i ? "rotate-180" : ""}`}
                  />
                </button>
                {open === i && (
                  <div className="px-6 pb-6 pl-[52px]">
                    <p className="text-sm text-warm-gray leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
      <FloatingButtons />
    </>
  );
}
