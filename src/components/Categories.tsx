import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { StoreCategory } from "@/lib/types";
import FadeUp from "./FadeUp";

// Category display config: order label and min price display
const CATEGORY_META: Record<string, { price: string }> = {
  condolence: { price: "30,000원~" },
  celebration: { price: "50,000원~" },
  promotion: { price: "80,000원~" },
  opening: { price: "60,000원~" },
  orchid: { price: "70,000원~" },
};

interface CategoriesProps {
  categories: StoreCategory[];
}

export default function Categories({ categories }: CategoriesProps) {
  return (
    <section className="py-24 lg:py-30 px-6 lg:px-12 bg-white">
      <FadeUp>
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">
              Our Categories
            </p>
            <h2 className="text-3xl lg:text-[40px] font-extrabold leading-snug text-charcoal tracking-tight">
              마음을 전하는
              <br />
              특별한 방법
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden sm:flex items-center gap-2 text-sm text-rose font-medium hover:gap-3.5 transition-all"
          >
            전체 카테고리 보기 <ArrowRight size={16} />
          </Link>
        </div>
      </FadeUp>

      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-[280px_280px] gap-5 stagger">
        {categories.map((cat, i) => {
          const meta = CATEGORY_META[cat.slug];
          const total = categories.length;
          const countLabel = `${String(i + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

          return (
            <FadeUp key={cat.id}>
              <Link
                href={`/products/${cat.slug}`}
                className={`group relative block rounded-2xl overflow-hidden ${
                  i === 0 ? "md:row-span-2 min-h-[280px] md:min-h-0 h-full" : "min-h-[240px] md:min-h-0 h-full"
                }`}
              >
                {/* Image */}
                {cat.image && (
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                )}
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Arrow */}
                <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center opacity-0 -translate-x-2.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowUpRight size={18} className="text-white" />
                </div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-white">
                  <p className="text-xs opacity-70 mb-2">{countLabel}</p>
                  <p className={`font-bold mb-1.5 ${i === 0 ? "text-2xl lg:text-[28px]" : "text-xl lg:text-[22px]"}`}>
                    {cat.name}
                  </p>
                  <p className="text-sm opacity-85 font-light">{meta?.price ?? ""}</p>
                </div>
              </Link>
            </FadeUp>
          );
        })}
      </div>
    </section>
  );
}
