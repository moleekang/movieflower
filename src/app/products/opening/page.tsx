import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { ALL_PRODUCTS, IMAGES } from "@/lib/constants";

export const metadata = { title: "개업화환 | 무비플라워" };

export default function OpeningPage() {
  const products = ALL_PRODUCTS.filter((p) => p.category === "opening");
  return (
    <>
      <Header />
      <PageHeader label="Grand Opening" title="개업화환" desc="개업 · 이전 · 확장을 축하하는 화환" image={IMAGES.opening} />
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
