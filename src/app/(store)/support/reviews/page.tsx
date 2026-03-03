import Link from "next/link";
import FloatingButtons from "@/components/FloatingButtons";
import { getReviews } from "@/app/actions/review";
import { ArrowLeft, Star } from "lucide-react";

export const metadata = { title: "고객 후기 | 무비플라워" };

export default async function ReviewsPage() {
  const reviews = await getReviews();

  const avgStars = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length).toFixed(1)
    : "0.0";

  return (
    <>
      <div className="pt-20" />
      <section className="py-16 px-6 lg:px-12 bg-cream min-h-[70vh]">
        <div className="max-w-4xl mx-auto">
          <Link href="/support" className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-rose mb-8 transition-colors">
            <ArrowLeft size={16} /> 고객센터
          </Link>
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">Review</p>
            <h1 className="text-3xl lg:text-[40px] font-extrabold text-charcoal tracking-tight">고객 후기</h1>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-2xl p-8 mb-8 flex flex-col sm:flex-row items-center gap-8">
            <div className="text-center">
              <p className="text-5xl font-black text-charcoal">{avgStars}</p>
              <div className="flex gap-0.5 justify-center mt-2">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} size={16} className={s <= Math.round(Number(avgStars)) ? "text-gold fill-gold" : "text-gray-300"} />
                ))}
              </div>
              <p className="text-xs text-warm-gray mt-2">{reviews.length}개의 후기</p>
            </div>
            <div className="flex-1 space-y-2">
              {[5,4,3,2,1].map((star) => {
                const count = reviews.filter((r) => r.stars === star).length;
                const pct = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                return (
                  <div key={star} className="flex items-center gap-3 text-sm">
                    <span className="w-8 text-right text-warm-gray">{star}점</span>
                    <div className="flex-1 h-2 bg-light-gray rounded-full overflow-hidden">
                      <div className="h-full bg-gold rounded-full transition-all" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="w-8 text-warm-gray">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Review list */}
          {reviews.length === 0 ? (
            <p className="text-center text-warm-gray py-20">등록된 후기가 없습니다.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reviews.map((review) => (
                <div key={review.id} className="bg-white p-7 rounded-2xl hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all">
                  <div className="flex gap-0.5 mb-3.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={14} className={j < review.stars ? "text-gold fill-gold" : "text-gray-300"} />
                    ))}
                  </div>
                  <p className="text-sm leading-[1.7] text-charcoal mb-4">{review.text}</p>
                  <p className="text-xs text-warm-gray">{review.author} · {review.productName}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <FloatingButtons />
    </>
  );
}
