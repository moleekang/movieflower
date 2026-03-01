import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import ProductCard from "@/components/ProductCard";
import { ALL_PRODUCTS } from "@/lib/constants";
import { ShoppingCart, Truck, Camera, Phone, ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return ALL_PRODUCTS.map((p) => ({ id: String(p.id) }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = ALL_PRODUCTS.find((p) => String(p.id) === id);
  if (!product) return notFound();

  const related = ALL_PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <>
      <Header />
      <div className="pt-20" />

      <section className="px-6 lg:px-12 py-12">
        <Link href={`/products/${product.category}`} className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-rose mb-8 transition-colors">
          <ArrowLeft size={16} /> 목록으로 돌아가기
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative h-[400px] lg:h-[540px] rounded-2xl overflow-hidden bg-light-gray">
            <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" priority />
            {product.badge && (
              <span className={`absolute top-6 left-6 px-4 py-2 rounded-lg text-xs font-bold text-white ${product.badgeColor}`}>
                {product.badge}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-3">
              {product.category === "condolence" && "Condolence"}
              {product.category === "celebration" && "Celebration"}
              {product.category === "promotion" && "Promotion"}
              {product.category === "opening" && "Grand Opening"}
              {product.category === "orchid" && "Premium Orchid"}
            </p>
            <h1 className="text-3xl lg:text-[40px] font-extrabold text-charcoal tracking-tight mb-4">
              {product.name}
            </h1>
            <p className="text-warm-gray leading-relaxed mb-8">{product.desc}</p>

            <div className="flex items-baseline gap-3 mb-8 pb-8 border-b border-light-gray">
              {product.originalPrice && (
                <span className="text-lg text-warm-gray line-through">
                  {product.originalPrice.toLocaleString()}원
                </span>
              )}
              <span className="text-3xl font-bold text-charcoal">
                {product.price.toLocaleString()}
                <span className="text-base font-normal text-warm-gray ml-1">원</span>
              </span>
            </div>

            {/* Options mock */}
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">리본 문구</label>
                <input
                  type="text"
                  placeholder="축하/조문 문구를 입력해주세요"
                  className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">배송지</label>
                <input
                  type="text"
                  placeholder="배송 받으실 주소를 입력해주세요"
                  className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <button className="flex-1 py-4 bg-charcoal text-white rounded-full text-[15px] font-semibold hover:bg-rose-dark transition-all hover:-translate-y-0.5 hover:shadow-lg">
                바로 주문하기
              </button>
              <button className="w-14 h-14 rounded-full bg-light-gray flex items-center justify-center hover:bg-rose hover:text-white transition-colors group">
                <ShoppingCart size={20} className="text-charcoal group-hover:text-white transition-colors" />
              </button>
            </div>

            {/* Promises mini */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-light-gray">
              <div className="text-center">
                <Truck size={20} className="mx-auto mb-2 text-rose" />
                <p className="text-[11px] text-warm-gray">당일 배송</p>
              </div>
              <div className="text-center">
                <Camera size={20} className="mx-auto mb-2 text-rose" />
                <p className="text-[11px] text-warm-gray">사진 전송</p>
              </div>
              <div className="text-center">
                <Phone size={20} className="mx-auto mb-2 text-rose" />
                <p className="text-[11px] text-warm-gray">365일 상담</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="py-16 px-6 lg:px-12 bg-light-gray">
          <h2 className="text-2xl font-extrabold text-charcoal mb-8">관련 상품</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      <Footer />
      <FloatingButtons />
    </>
  );
}
