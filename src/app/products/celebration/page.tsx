import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { ALL_PRODUCTS, IMAGES } from "@/lib/constants";

export const metadata = { title: "축하화환 | 무비플라워" };

export default function CelebrationPage() {
  const products = ALL_PRODUCTS.filter((p) => p.category === "celebration");
  return (
    <>
      <Header />
      <PageHeader label="Celebration" title="축하화환" desc="결혼 · 행사 · 수상 축하에 어울리는 화환" image={IMAGES.celebration} />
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
