"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useRouter } from "next/navigation";

export default function CartDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    totalAmount,
    totalItems,
    isDrawerOpen,
    closeDrawer,
  } = useCart();
  const router = useRouter();

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  const handleOrder = () => {
    closeDrawer();
    router.push("/order?from=cart");
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 z-[60] transition-opacity duration-300 ${
          isDrawerOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={closeDrawer}
      />

      {/* Drawer */}
      <div
        data-testid="cart-drawer"
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-[70] shadow-2xl transition-transform duration-300 ease-in-out flex flex-col ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-light-gray">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-charcoal" />
            <h2 className="text-lg font-bold text-charcoal">
              장바구니
              {totalItems > 0 && (
                <span className="ml-2 text-sm font-normal text-warm-gray">
                  ({totalItems}개)
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={closeDrawer}
            className="p-2 rounded-xl hover:bg-light-gray transition-colors"
            aria-label="장바구니 닫기"
          >
            <X size={20} className="text-charcoal" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag
                size={48}
                className="text-light-gray mb-4"
                strokeWidth={1.5}
              />
              <p className="text-warm-gray text-sm mb-6">
                장바구니가 비어있습니다
              </p>
              <Link
                href="/products"
                onClick={closeDrawer}
                className="px-6 py-2.5 bg-charcoal text-white rounded-full text-sm font-semibold hover:bg-rose-dark transition-all"
              >
                상품 둘러보기
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.productId}
                  className="flex gap-4 p-3 rounded-xl bg-cream/50"
                >
                  {/* Product image */}
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-light-gray">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-charcoal truncate">
                      {item.name}
                    </h3>
                    <p className="text-sm font-bold text-charcoal mt-1">
                      {(item.price * item.quantity).toLocaleString()}원
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        className="w-7 h-7 rounded-lg border border-light-gray flex items-center justify-center hover:bg-light-gray disabled:opacity-40 transition-colors"
                        aria-label="수량 감소"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-medium text-charcoal w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="w-7 h-7 rounded-lg border border-light-gray flex items-center justify-center hover:bg-light-gray transition-colors"
                        aria-label="수량 증가"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="self-start p-1.5 rounded-lg hover:bg-rose/10 transition-colors"
                    aria-label="삭제"
                  >
                    <Trash2 size={14} className="text-warm-gray hover:text-rose" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-light-gray px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-warm-gray">합계</span>
              <span className="text-xl font-bold text-charcoal">
                {totalAmount.toLocaleString()}
                <span className="text-sm font-normal text-warm-gray ml-0.5">
                  원
                </span>
              </span>
            </div>
            <button
              onClick={handleOrder}
              className="w-full py-4 bg-charcoal text-white rounded-full text-[15px] font-semibold hover:bg-rose-dark transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              주문하기
            </button>
          </div>
        )}
      </div>
    </>
  );
}
