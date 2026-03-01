import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { ALL_PRODUCTS, IMAGES } from "@/lib/constants";

export const metadata = { title: "근조화환 | 무비플라워" };

export default function CondolencePage() {
  const products = ALL_PRODUCTS.filter((p) => p.category === "condolence");
  return (
    <>
      <Header />
      <PageHeader label="Condolence" title="근조화환" desc="24시간 전국 당일 배송 · 격조 있는 근조화환" image={IMAGES.condolence} />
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
