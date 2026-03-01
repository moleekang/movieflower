import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { ALL_PRODUCTS, IMAGES } from "@/lib/constants";

export const metadata = { title: "동·서양란 | 무비플라워" };

export default function OrchidPage() {
  const products = ALL_PRODUCTS.filter((p) => p.category === "orchid");
  return (
    <>
      <Header />
      <PageHeader label="Premium Orchid" title="동·서양란" desc="프리미엄 화원에서 선별한 고급 란" image={IMAGES.orchid} />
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
