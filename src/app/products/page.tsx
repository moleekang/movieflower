import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { ALL_PRODUCTS, IMAGES } from "@/lib/constants";
import Link from "next/link";

export const metadata = { title: "전체 상품 | 무비플라워" };

const categories = [
  { id: "all", label: "전체" },
  { id: "condolence", label: "근조화환" },
  { id: "celebration", label: "축하화환" },
  { id: "promotion", label: "승진화환" },
  { id: "opening", label: "개업화환" },
  { id: "orchid", label: "동·서양란" },
];

export default function AllProductsPage() {
  return (
    <>
      <Header />
      <PageHeader
        label="All Products"
        title="전체 상품"
        desc="무비플라워의 모든 상품을 한눈에"
        image={IMAGES.celebration}
      />
      <section className="py-16 px-6 lg:px-12 bg-cream">
        {/* Category filter links */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={cat.id === "all" ? "/products" : `/products/${cat.id}`}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                cat.id === "all"
                  ? "bg-charcoal text-white"
                  : "bg-white text-charcoal hover:bg-rose hover:text-white"
              }`}
            >
              {cat.label}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {ALL_PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      <Footer />
      <FloatingButtons />
    </>
  );
}
