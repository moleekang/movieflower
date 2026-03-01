import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { ALL_PRODUCTS, IMAGES } from "@/lib/constants";

export const metadata = { title: "승진화환 | 무비플라워" };

export default function PromotionPage() {
  const products = ALL_PRODUCTS.filter((p) => p.category === "promotion");
  return (
    <>
      <Header />
      <PageHeader label="Promotion" title="승진화환" desc="취임 · 승진 · 영전을 축하하는 품격 있는 화환" image={IMAGES.promotion} />
      <section className="py-16 px-6 lg:px-12 bg-cream">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
      <Footer />
      <FloatingButtons />
    </>
  );
}
