import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { NOTICES, REVIEWS } from "@/lib/constants";
import FadeUp from "./FadeUp";

export default function NoticeReviews() {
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
              {NOTICES.map((notice, i) => (
                <li
                  key={i}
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
                    {notice.date}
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
              {REVIEWS.map((review, i) => (
                <div
                  key={i}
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
                    {review.author} · {review.product}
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
