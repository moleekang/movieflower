import Header from "@/components/Header";
import Hero from "@/components/Hero";
import QuickNav from "@/components/QuickNav";
import Categories from "@/components/Categories";
import BestProducts from "@/components/BestProducts";
import Promise from "@/components/Promise";
import OrchidBanner from "@/components/OrchidBanner";
import NoticeReviews from "@/components/NoticeReviews";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <QuickNav />
        <Categories />
        <BestProducts />
        <Promise />
        <OrchidBanner />
        <NoticeReviews />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
