import Hero from "@/components/Hero";
import QuickNav from "@/components/QuickNav";
import Categories from "@/components/Categories";
import BestProducts from "@/components/BestProducts";
import PromiseSection from "@/components/Promise";
import OrchidBanner from "@/components/OrchidBanner";
import NoticeReviews from "@/components/NoticeReviews";
import FloatingButtons from "@/components/FloatingButtons";
import { getCategories } from "@/app/actions/category";
import { getBestProducts } from "@/app/actions/product";
import { getNotices } from "@/app/actions/notice";
import { getRecentReviews } from "@/app/actions/review";

export default async function Home() {
  const [categories, bestProducts, notices, reviews] = await Promise.all([
    getCategories(),
    getBestProducts(),
    getNotices(5),
    getRecentReviews(4),
  ]);

  return (
    <>
      <main>
        <Hero />
        <QuickNav />
        <Categories categories={categories} />
        <BestProducts products={bestProducts} />
        <PromiseSection />
        <OrchidBanner />
        <NoticeReviews notices={notices} reviews={reviews} />
      </main>
      <FloatingButtons />
    </>
  );
}
