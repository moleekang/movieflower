import FloatingButtons from "@/components/FloatingButtons";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/app/actions/product";
import { getCategories } from "@/app/actions/category";
import { IMAGES } from "@/lib/constants";
import Link from "next/link";

export const metadata = { title: "전체 상품 | 무비플라워" };

export default async function AllProductsPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <>
      <PageHeader
        label="All Products"
        title="전체 상품"
        desc="무비플라워의 모든 상품을 한눈에"
        image={IMAGES.celebration}
      />
      <section className="py-16 px-6 lg:px-12 bg-cream">
        {/* Category filter links */}
        <div className="flex flex-wrap gap-3 mb-10">
          <Link
            href="/products"
            className="px-5 py-2.5 rounded-full text-sm font-medium transition-all bg-charcoal text-white"
          >
            전체
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products/${cat.slug}`}
              className="px-5 py-2.5 rounded-full text-sm font-medium transition-all bg-white text-charcoal hover:bg-rose hover:text-white"
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <p className="text-center text-warm-gray py-20">등록된 상품이 없습니다.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
      <FloatingButtons />
    </>
  );
}
