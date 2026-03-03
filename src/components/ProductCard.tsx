"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import type { StoreProduct } from "@/lib/types";
import { useCart } from "@/lib/cart-context";

export default function ProductCard({ product }: { product: StoreProduct }) {
  const imageUrl = product.images[0]?.url ?? "/placeholder.jpg";
  const { addItem, openDrawer } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: imageUrl,
      quantity: 1,
    });
    openDrawer();
  };

  return (
    <Link
      href={`/products/detail/${product.id}`}
      className="group bg-white rounded-2xl overflow-hidden transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] block"
    >
      <div className="relative h-[260px] overflow-hidden">
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {product.badge && (
          <span
            className={`absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-lg text-[11px] font-bold text-white ${product.badgeColor}`}
          >
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-[16px] font-semibold mb-1.5 leading-snug text-charcoal">
          {product.name}
        </h3>
        <p className="text-[13px] text-warm-gray mb-4 leading-relaxed line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-charcoal">
            {product.price.toLocaleString()}
            <span className="text-[13px] font-normal text-warm-gray">원</span>
          </span>
          <button
            className="w-10 h-10 rounded-xl bg-light-gray flex items-center justify-center hover:bg-rose transition-colors group/cart"
            aria-label="장바구니 담기"
            onClick={handleAddToCart}
          >
            <ShoppingCart
              size={16}
              className="text-charcoal group-hover/cart:text-white transition-colors"
            />
          </button>
        </div>
      </div>
    </Link>
  );
}
