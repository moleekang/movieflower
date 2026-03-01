"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { ALL_PRODUCTS } from "@/lib/constants";
import { ArrowLeft, CheckCircle } from "lucide-react";

export default function OrderPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <>
        <Header />
        <div className="pt-20" />
        <section className="py-32 px-6 bg-cream min-h-[70vh] flex items-center justify-center">
          <div className="text-center">
            <CheckCircle size={64} className="text-green mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-charcoal mb-3">주문이 접수되었습니다</h2>
            <p className="text-warm-gray mb-2">주문번호: MF-2026030100001</p>
            <p className="text-sm text-warm-gray mb-8">2~3시간 이내 배송 예정입니다.</p>
            <Link href="/" className="px-8 py-3 bg-charcoal text-white rounded-full text-sm font-semibold hover:bg-rose-dark transition-all">
              메인으로 돌아가기
            </Link>
          </div>
        </section>
        <Footer />
        <FloatingButtons />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="pt-20" />
      <section className="py-16 px-6 lg:px-12 bg-cream min-h-[70vh]">
        <div className="max-w-3xl mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-rose mb-8 transition-colors">
            <ArrowLeft size={16} /> 홈으로
          </Link>
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">Quick Order</p>
            <h1 className="text-3xl lg:text-[40px] font-extrabold text-charcoal tracking-tight">빠른 주문</h1>
          </div>

          <div className="bg-white rounded-2xl p-8">
            <div className="space-y-5">
              {/* Product select */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">상품 선택</label>
                <select className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors">
                  <option value="">상품을 선택해주세요</option>
                  {ALL_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} - {p.price.toLocaleString()}원
                    </option>
                  ))}
                </select>
              </div>

              {/* Orderer info */}
              <div className="pt-4 border-t border-light-gray">
                <h3 className="text-base font-bold text-charcoal mb-4">주문자 정보</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">이름</label>
                    <input type="text" placeholder="주문자 이름" className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">연락처</label>
                    <input type="tel" placeholder="010-0000-0000" className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors" />
                  </div>
                </div>
              </div>

              {/* Delivery info */}
              <div className="pt-4 border-t border-light-gray">
                <h3 className="text-base font-bold text-charcoal mb-4">배송 정보</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-charcoal mb-2">받으시는 분</label>
                      <input type="text" placeholder="받으시는 분 이름" className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-charcoal mb-2">받으시는 분 연락처</label>
                      <input type="tel" placeholder="010-0000-0000" className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">배송지 주소</label>
                    <input type="text" placeholder="배송 받으실 주소를 입력해주세요" className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">리본 문구</label>
                    <input type="text" placeholder="축하/조문 문구를 입력해주세요" className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">희망 배송일시</label>
                    <input type="datetime-local" className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors" />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="pt-4 border-t border-light-gray">
                <h3 className="text-base font-bold text-charcoal mb-4">결제 수단</h3>
                <div className="flex flex-wrap gap-3">
                  {["신용카드", "계좌이체", "무통장입금", "카카오페이", "네이버페이"].map((method) => (
                    <label key={method} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-light-gray bg-white cursor-pointer hover:border-rose transition-colors has-[:checked]:border-rose has-[:checked]:bg-rose/5">
                      <input type="radio" name="payment" value={method} className="accent-rose" />
                      <span className="text-sm text-charcoal">{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">요청사항</label>
                <textarea rows={3} placeholder="배송 시 요청사항을 입력해주세요" className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors resize-none" />
              </div>

              <button
                onClick={() => setSubmitted(true)}
                className="w-full py-4 bg-charcoal text-white rounded-full text-[15px] font-semibold hover:bg-rose-dark transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                주문하기
              </button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <FloatingButtons />
    </>
  );
}
