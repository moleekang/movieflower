import { notFound } from "next/navigation";
import type { Metadata } from "next";
import FloatingButtons from "@/components/FloatingButtons";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/app/actions/product";
import { getCategory, getCategories } from "@/app/actions/category";
import Link from "next/link";
import { IMAGES } from "@/lib/constants";

// Slug to English label mapping
const SLUG_LABELS: Record<string, string> = {
  condolence: "Condolence",
  celebration: "Celebration",
  promotion: "Promotion",
  opening: "Grand Opening",
  orchid: "Premium Orchid",
};

// Fallback images by slug
const SLUG_IMAGES: Record<string, string> = {
  condolence: IMAGES.condolence,
  celebration: IMAGES.celebration,
  promotion: IMAGES.promotion,
  opening: IMAGES.opening,
  orchid: IMAGES.orchid,
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) return { title: "카테고리를 찾을 수 없습니다 | 무비플라워" };
  return { title: `${category.name} | 무비플라워` };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) return notFound();

  const products = await getProducts(slug);
  const allCategories = await getCategories();

  const headerImage = category.image ?? SLUG_IMAGES[slug] ?? IMAGES.celebration;
  const label = SLUG_LABELS[slug] ?? category.name;

  return (
    <>
      <PageHeader
        label={label}
        title={category.name}
        desc={category.description ?? ""}
        image={headerImage}
      />
      <section className="py-16 px-6 lg:px-12 bg-cream">
        {/* Category filter links */}
        <div className="flex flex-wrap gap-3 mb-10">
          <Link
            href="/products"
            className="px-5 py-2.5 rounded-full text-sm font-medium transition-all bg-white text-charcoal hover:bg-rose hover:text-white"
          >
            전체
          </Link>
          {allCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products/${cat.slug}`}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                cat.slug === slug
                  ? "bg-charcoal text-white"
                  : "bg-white text-charcoal hover:bg-rose hover:text-white"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <p className="text-center text-warm-gray py-20">등록된 상품이 없습니다.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
