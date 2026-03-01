"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { ArrowLeft, Search, Package, Truck, CheckCircle2, MapPin } from "lucide-react";

const mockResult = {
  orderNo: "MF-2026022800042",
  product: "화사한 축하화환",
  status: "배송완료",
  timeline: [
    { time: "2026.02.28 09:00", label: "주문 접수", done: true },
    { time: "2026.02.28 09:30", label: "제작 시작", done: true },
    { time: "2026.02.28 10:45", label: "제작 완료", done: true },
    { time: "2026.02.28 11:00", label: "배송 출발", done: true },
    { time: "2026.02.28 11:42", label: "배송 완료", done: true },
  ],
};

export default function DeliveryPage() {
  const [searched, setSearched] = useState(false);
  const [orderNo, setOrderNo] = useState("");

  return (
    <>
      <Header />
      <div className="pt-20" />
      <section className="py-16 px-6 lg:px-12 bg-cream min-h-[70vh]">
        <div className="max-w-2xl mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-rose mb-8 transition-colors">
            <ArrowLeft size={16} /> 홈으로
          </Link>
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">Delivery Tracking</p>
            <h1 className="text-3xl lg:text-[40px] font-extrabold text-charcoal tracking-tight">배송조회</h1>
          </div>

          {/* Search */}
          <div className="bg-white rounded-2xl p-6 mb-8">
            <div className="flex gap-3">
              <input
                type="text"
                value={orderNo}
                onChange={(e) => setOrderNo(e.target.value)}
                placeholder="주문번호를 입력해주세요 (예: MF-2026022800042)"
                className="flex-1 px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
              />
              <button
                onClick={() => setSearched(true)}
                className="px-6 py-3 bg-charcoal text-white rounded-xl text-sm font-semibold hover:bg-rose-dark transition-all flex items-center gap-2"
              >
                <Search size={16} /> 조회
              </button>
            </div>
          </div>

          {/* Result */}
          {searched && (
            <div className="bg-white rounded-2xl p-8">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-light-gray">
                <div>
                  <p className="text-xs text-warm-gray mb-1">주문번호</p>
                  <p className="text-lg font-bold text-charcoal">{mockResult.orderNo}</p>
                </div>
                <span className="px-4 py-2 bg-green/10 text-green rounded-full text-sm font-semibold">
                  {mockResult.status}
                </span>
              </div>

              <div className="mb-8">
                <p className="text-sm text-warm-gray mb-1">상품명</p>
                <p className="text-base font-semibold text-charcoal">{mockResult.product}</p>
              </div>

              {/* Timeline */}
              <div className="space-y-0">
                {mockResult.timeline.map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.done ? "bg-green text-white" : "bg-light-gray text-warm-gray"}`}>
                        {i === 0 && <Package size={14} />}
                        {i === 1 && <MapPin size={14} />}
                        {i === 2 && <CheckCircle2 size={14} />}
                        {i === 3 && <Truck size={14} />}
                        {i === 4 && <CheckCircle2 size={14} />}
                      </div>
                      {i < mockResult.timeline.length - 1 && (
                        <div className={`w-0.5 h-10 ${step.done ? "bg-green" : "bg-light-gray"}`} />
                      )}
                    </div>
                    <div className="pb-6">
                      <p className={`text-sm font-semibold ${step.done ? "text-charcoal" : "text-warm-gray"}`}>
                        {step.label}
                      </p>
                      <p className="text-xs text-warm-gray">{step.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
      <FloatingButtons />
    </>
  );
}
