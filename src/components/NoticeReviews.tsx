import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import type { StoreNotice, StoreReview } from "@/lib/types";
import FadeUp from "./FadeUp";

function formatDate(date: Date): string {
  const d = new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}.${m}.${day}`;
}

interface NoticeReviewsProps {
  notices: StoreNotice[];
  reviews: StoreReview[];
}

export default function NoticeReviews({ notices, reviews }: NoticeReviewsProps) {
  return (
    <section className="py-24 lg:py-30 px-6 lg:px-12 bg-light-gray">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Notices */}
        <div>
          <FadeUp>
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">
                  Notice
                </p>
                <h2 className="text-2xl lg:text-[28px] font-extrabold text-charcoal">공지사항</h2>
              </div>
              <Link
                href="/support/notice"
                className="flex items-center gap-2 text-sm text-rose font-medium hover:gap-3.5 transition-all"
              >
                더보기 <ArrowRight size={16} />
              </Link>
            </div>
          </FadeUp>

          <FadeUp>
            <ul className="flex flex-col">
              {notices.length === 0 && (
                <li className="py-5 text-sm text-warm-gray">등록된 공지사항이 없습니다.</li>
              )}
              {notices.map((notice, i) => (
                <li
                  key={notice.id}
                  className={`flex items-center justify-between py-5 border-b border-black/[0.06] cursor-pointer hover:pl-2 transition-all ${
                    i === 0 ? "pt-0" : ""
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    {notice.tag && (
                      <span
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold text-white whitespace-nowrap ${notice.tagColor}`}
                      >
                        {notice.tag}
                      </span>
                    )}
                    <span className="text-sm text-charcoal">{notice.title}</span>
                  </div>
                  <span className="text-xs text-warm-gray whitespace-nowrap ml-4">
                    {formatDate(notice.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>

        {/* Reviews */}
        <div>
          <FadeUp>
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">
                  Review
                </p>
                <h2 className="text-2xl lg:text-[28px] font-extrabold text-charcoal">고객 후기</h2>
              </div>
              <Link
                href="/support/reviews"
                className="flex items-center gap-2 text-sm text-rose font-medium hover:gap-3.5 transition-all"
              >
                더보기 <ArrowRight size={16} />
              </Link>
            </div>
          </FadeUp>

          <FadeUp>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reviews.length === 0 && (
                <p className="text-sm text-warm-gray col-span-full">등록된 후기가 없습니다.</p>
              )}
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white p-7 rounded-2xl hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all"
                >
                  <div className="flex gap-0.5 mb-3.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        size={14}
                        className={j < review.stars ? "text-gold fill-gold" : "text-gray-300"}
                      />
                    ))}
                  </div>
                  <p className="text-sm leading-[1.7] text-charcoal mb-4">{review.text}</p>
                  <p className="text-xs text-warm-gray">
                    {review.author} · {review.productName}
                  </p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
