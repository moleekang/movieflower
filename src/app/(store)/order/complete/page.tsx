import Link from "next/link";
import { CheckCircle } from "lucide-react";
import FloatingButtons from "@/components/FloatingButtons";

export const metadata = { title: "주문 완료 | 무비플라워" };

export default async function OrderCompletePage({
  searchParams,
}: {
  searchParams: Promise<{ orderNumber?: string }>;
}) {
  const { orderNumber } = await searchParams;

  return (
    <>
      <div className="pt-20" />
      <section className="py-32 px-6 bg-cream min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <CheckCircle size={64} className="text-green mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-charcoal mb-3">
            주문이 완료되었습니다
          </h2>
          {orderNumber && (
            <p className="text-warm-gray mb-2">
              주문번호: <span className="font-semibold text-charcoal">{orderNumber}</span>
            </p>
          )}
          <p className="text-sm text-warm-gray mb-8">
            2~3시간 이내 배송 예정입니다.
          </p>
          <Link
            href="/"
            className="px-8 py-3 bg-charcoal text-white rounded-full text-sm font-semibold hover:bg-rose-dark transition-all"
          >
            홈으로 돌아가기
          </Link>
        </div>
      </section>
      <FloatingButtons />
    </>
  );
}
