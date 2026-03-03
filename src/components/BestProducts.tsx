"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingCart } from "lucide-react";
import type { StoreProduct } from "@/lib/types";
import FadeUp from "./FadeUp";

interface BestProductsProps {
  products: StoreProduct[];
}

export default function BestProducts({ products }: BestProductsProps) {
  return (
    <section className="py-24 lg:py-30 px-6 lg:px-12 bg-cream">
      <FadeUp>
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">
              Best Products
            </p>
            <h2 className="text-3xl lg:text-[40px] font-extrabold leading-snug text-charcoal tracking-tight">
              고객이 가장 많이
              <br />
              선택한 상품
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden sm:flex items-center gap-2 text-sm text-rose font-medium hover:gap-3.5 transition-all"
          >
            전체 상품 보기 <ArrowRight size={16} />
          </Link>
        </div>
      </FadeUp>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger">
        {products.map((product) => {
          const imageUrl = product.images[0]?.url ?? "/placeholder.jpg";

          return (
            <FadeUp key={product.id}>
              <Link
                href={`/products/detail/${product.id}`}
                className="group bg-white rounded-2xl overflow-hidden transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] block"
              >
                <div className="relative h-[280px] overflow-hidden">
                  <Image
                    src={imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {product.badge && (
                    <span
                      className={`absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-lg text-[11px] font-bold text-white ${product.badgeColor}`}
                    >
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-[17px] font-semibold mb-2 leading-snug text-charcoal">
                    {product.name}
                  </h3>
                  <p className="text-[13px] text-warm-gray mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-charcoal">
                      {product.price.toLocaleString()}
                      <span className="text-[13px] font-normal text-warm-gray">원</span>
                    </span>
                    <button
                      className="w-[42px] h-[42px] rounded-xl bg-light-gray flex items-center justify-center hover:bg-rose transition-colors group/cart"
                      aria-label="장바구니 담기"
                      onClick={(e) => e.preventDefault()}
                    >
                      <ShoppingCart
                        size={18}
                        className="text-charcoal group-hover/cart:text-white transition-colors"
                      />
                    </button>
                  </div>
                </div>
              </Link>
            </FadeUp>
          );
        })}
      </div>
    </section>
  );
}
