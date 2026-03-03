"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import FloatingButtons from "@/components/FloatingButtons";
import { ArrowLeft, CheckCircle, Loader2 } from "lucide-react";
import { createInquiry } from "@/app/actions/inquiry";

export default function InquiryPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        await createInquiry(formData);
        setSubmitted(true);
      } catch (err) {
        setError(err instanceof Error ? err.message : "문의 접수 중 오류가 발생했습니다.");
      }
    });
  }

  if (submitted) {
    return (
      <>
        <div className="pt-20" />
        <section className="py-32 px-6 bg-cream min-h-[70vh] flex items-center justify-center">
          <div className="text-center">
            <CheckCircle size={64} className="text-green mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-charcoal mb-3">문의가 접수되었습니다</h2>
            <p className="text-warm-gray mb-8">영업일 기준 1~2일 내 답변 드리겠습니다.</p>
            <Link href="/support" className="px-8 py-3 bg-charcoal text-white rounded-full text-sm font-semibold hover:bg-rose-dark transition-all">
              고객센터로 돌아가기
            </Link>
          </div>
        </section>
        <FloatingButtons />
      </>
    );
  }

  return (
    <>
      <div className="pt-20" />
      <section className="py-16 px-6 lg:px-12 bg-cream min-h-[70vh]">
        <div className="max-w-2xl mx-auto">
          <Link href="/support" className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-rose mb-8 transition-colors">
            <ArrowLeft size={16} /> 고객센터
          </Link>
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">Inquiry</p>
            <h1 className="text-3xl lg:text-[40px] font-extrabold text-charcoal tracking-tight">1:1 문의</h1>
          </div>

          {error && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="bg-white rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">문의 유형</label>
                <select
                  name="type"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                >
                  <option value="주문/결제 문의">주문/결제 문의</option>
                  <option value="배송 문의">배송 문의</option>
                  <option value="상품 문의">상품 문의</option>
                  <option value="교환/환불 문의">교환/환불 문의</option>
                  <option value="기타 문의">기타 문의</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">이름</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="이름을 입력해주세요"
                  className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">연락처</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="010-0000-0000"
                  className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">이메일</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">문의 내용</label>
                <textarea
                  name="content"
                  required
                  rows={6}
                  placeholder="문의하실 내용을 자세히 적어주세요"
                  className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={isPending}
                className="w-full py-4 bg-charcoal text-white rounded-full text-[15px] font-semibold hover:bg-rose-dark transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin" />
                    접수 중...
                  </span>
                ) : (
                  "문의하기"
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
      <FloatingButtons />
    </>
  );
}
