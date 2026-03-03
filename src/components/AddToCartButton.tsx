"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart-context";

interface AddToCartButtonProps {
  productId: string;
  name: string;
  price: number;
  image: string;
}

export default function AddToCartButton({
  productId,
  name,
  price,
  image,
}: AddToCartButtonProps) {
  const { addItem, openDrawer } = useCart();

  const handleClick = () => {
    addItem({ productId, name, price, image, quantity: 1 });
    openDrawer();
  };

  return (
    <button
      onClick={handleClick}
      className="w-14 h-14 rounded-full bg-light-gray flex items-center justify-center hover:bg-rose hover:text-white transition-colors group"
      aria-label="장바구니 담기"
    >
      <ShoppingCart
        size={20}
        className="text-charcoal group-hover:text-white transition-colors"
      />
    </button>
  );
}
