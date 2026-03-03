"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useCart, type CartItem } from "@/lib/cart-context";
import { createOrder } from "@/app/actions/order";

interface ProductOption {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface OrderFormProps {
  product?: ProductOption | null;
  products?: ProductOption[];
  fromCart?: boolean;
}

interface OrderItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export default function OrderForm({ product, products, fromCart }: OrderFormProps) {
  const router = useRouter();
  const { items: cartItems, clearCart } = useCart();

  // Determine order items based on entry path
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [selectedProductId, setSelectedProductId] = useState("");

  useEffect(() => {
    if (product) {
      // Single product from URL param
      setOrderItems([
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ]);
    } else if (fromCart && cartItems.length > 0) {
      // Cart items
      setOrderItems(
        cartItems.map((ci: CartItem) => ({
          productId: ci.productId,
          name: ci.name,
          price: ci.price,
          image: ci.image,
          quantity: ci.quantity,
        }))
      );
    }
  }, [product, fromCart, cartItems]);

  // Form fields
  const [ordererName, setOrdererName] = useState("");
  const [ordererPhone, setOrdererPhone] = useState("");
  const [ordererEmail, setOrdererEmail] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [ribbonText, setRibbonText] = useState("");
  const [memo, setMemo] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");

  // UI state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  // Handle dropdown product selection (fallback mode)
  const handleProductSelect = (pid: string) => {
    setSelectedProductId(pid);
    const found = products?.find((p) => p.id === pid);
    if (found) {
      setOrderItems([
        {
          productId: found.id,
          name: found.name,
          price: found.price,
          image: found.image,
          quantity: 1,
        },
      ]);
    } else {
      setOrderItems([]);
    }
  };

  const totalAmount = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!ordererName.trim()) newErrors.ordererName = "주문자 이름을 입력해주세요.";
    if (!ordererPhone.trim()) newErrors.ordererPhone = "주문자 연락처를 입력해주세요.";
    if (!recipientName.trim()) newErrors.recipientName = "받으시는 분 이름을 입력해주세요.";
    if (!recipientPhone.trim()) newErrors.recipientPhone = "받으시는 분 연락처를 입력해주세요.";
    if (!recipientAddress.trim()) newErrors.recipientAddress = "배송지 주소를 입력해주세요.";
    if (orderItems.length === 0) newErrors.items = "주문 상품을 선택해주세요.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    setServerError("");

    const result = await createOrder({
      ordererName,
      ordererPhone,
      ordererEmail: ordererEmail || undefined,
      recipientName,
      recipientPhone,
      recipientAddress,
      deliveryDate: deliveryDate || undefined,
      ribbonText: ribbonText || undefined,
      memo: memo || undefined,
      paymentMethod,
      items: orderItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
      })),
    });

    if (result.success) {
      if (fromCart) {
        clearCart();
      }
      router.push(`/order/complete?orderNumber=${result.orderNumber}`);
    } else {
      setServerError(result.error);
      setSubmitting(false);
    }
  };

  const showDropdown = !product && !fromCart;

  return (
    <>
      <div className="pt-20" />
      <section className="py-16 px-6 lg:px-12 bg-cream min-h-[70vh]">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-rose mb-8 transition-colors"
          >
            <ArrowLeft size={16} /> 홈으로
          </Link>
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">
              Quick Order
            </p>
            <h1 className="text-3xl lg:text-[40px] font-extrabold text-charcoal tracking-tight">
              빠른 주문
            </h1>
          </div>

          <div className="bg-white rounded-2xl p-8">
            <div className="space-y-5">
              {/* Order items display */}
              {orderItems.length > 0 && (
                <div>
                  <h3 className="text-base font-bold text-charcoal mb-4">주문 상품</h3>
                  <ul className="space-y-3">
                    {orderItems.map((item) => (
                      <li
                        key={item.productId}
                        className="flex items-center gap-4 p-3 rounded-xl bg-cream/50"
                      >
                        <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-light-gray">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="56px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-charcoal truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-warm-gray">
                            {item.price.toLocaleString()}원 × {item.quantity}개
                          </p>
                        </div>
                        <p className="text-sm font-bold text-charcoal whitespace-nowrap">
                          {(item.price * item.quantity).toLocaleString()}원
                        </p>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-end mt-3 pt-3 border-t border-light-gray">
                    <span className="text-lg font-bold text-charcoal">
                      합계: {totalAmount.toLocaleString()}
                      <span className="text-sm font-normal text-warm-gray ml-0.5">원</span>
                    </span>
                  </div>
                </div>
              )}

              {/* Product dropdown (fallback mode) */}
              {showDropdown && (
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">
                    상품 선택
                  </label>
                  <select
                    value={selectedProductId}
                    onChange={(e) => handleProductSelect(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                  >
                    <option value="">상품을 선택해주세요</option>
                    {products?.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} - {p.price.toLocaleString()}원
                      </option>
                    ))}
                  </select>
                  {errors.items && (
                    <p className="text-xs text-rose mt-1">{errors.items}</p>
                  )}
                </div>
              )}

              {/* Orderer info */}
              <div className="pt-4 border-t border-light-gray">
                <h3 className="text-base font-bold text-charcoal mb-4">주문자 정보</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">
                      이름 <span className="text-rose">*</span>
                    </label>
                    <input
                      type="text"
                      value={ordererName}
                      onChange={(e) => setOrdererName(e.target.value)}
                      placeholder="주문자 이름"
                      className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                    />
                    {errors.ordererName && (
                      <p className="text-xs text-rose mt-1">{errors.ordererName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">
                      연락처 <span className="text-rose">*</span>
                    </label>
                    <input
                      type="tel"
                      value={ordererPhone}
                      onChange={(e) => setOrdererPhone(e.target.value)}
                      placeholder="010-0000-0000"
                      className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                    />
                    {errors.ordererPhone && (
                      <p className="text-xs text-rose mt-1">{errors.ordererPhone}</p>
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-semibold text-charcoal mb-2">
                    이메일 <span className="text-warm-gray text-xs font-normal">(선택)</span>
                  </label>
                  <input
                    type="email"
                    value={ordererEmail}
                    onChange={(e) => setOrdererEmail(e.target.value)}
                    placeholder="example@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                  />
                </div>
              </div>

              {/* Delivery info */}
              <div className="pt-4 border-t border-light-gray">
                <h3 className="text-base font-bold text-charcoal mb-4">배송 정보</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-charcoal mb-2">
                        받으시는 분 <span className="text-rose">*</span>
                      </label>
                      <input
                        type="text"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder="받으시는 분 이름"
                        className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                      />
                      {errors.recipientName && (
                        <p className="text-xs text-rose mt-1">{errors.recipientName}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-charcoal mb-2">
                        받으시는 분 연락처 <span className="text-rose">*</span>
                      </label>
                      <input
                        type="tel"
                        value={recipientPhone}
                        onChange={(e) => setRecipientPhone(e.target.value)}
                        placeholder="010-0000-0000"
                        className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                      />
                      {errors.recipientPhone && (
                        <p className="text-xs text-rose mt-1">{errors.recipientPhone}</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">
                      배송지 주소 <span className="text-rose">*</span>
                    </label>
                    <input
                      type="text"
                      value={recipientAddress}
                      onChange={(e) => setRecipientAddress(e.target.value)}
                      placeholder="배송 받으실 주소를 입력해주세요"
                      className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                    />
                    {errors.recipientAddress && (
                      <p className="text-xs text-rose mt-1">{errors.recipientAddress}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">
                      리본 문구
                    </label>
                    <input
                      type="text"
                      value={ribbonText}
                      onChange={(e) => setRibbonText(e.target.value)}
                      placeholder="축하/조문 문구를 입력해주세요"
                      className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">
                      희망 배송일시
                    </label>
                    <input
                      type="datetime-local"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="pt-4 border-t border-light-gray">
                <h3 className="text-base font-bold text-charcoal mb-4">결제 수단</h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    { value: "card", label: "신용카드" },
                    { value: "transfer", label: "계좌이체" },
                    { value: "deposit", label: "무통장입금" },
                    { value: "kakao", label: "카카오페이" },
                    { value: "naver", label: "네이버페이" },
                  ].map((method) => (
                    <label
                      key={method.value}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-light-gray bg-white cursor-pointer hover:border-rose transition-colors has-[:checked]:border-rose has-[:checked]:bg-rose/5"
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.value}
                        checked={paymentMethod === method.value}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-rose"
                      />
                      <span className="text-sm text-charcoal">{method.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  요청사항
                </label>
                <textarea
                  rows={3}
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  placeholder="배송 시 요청사항을 입력해주세요"
                  className="w-full px-4 py-3 rounded-xl border border-light-gray bg-white text-sm focus:outline-none focus:border-rose transition-colors resize-none"
                />
              </div>

              {serverError && (
                <div className="p-4 rounded-xl bg-rose/10 text-rose text-sm">
                  {serverError}
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full py-4 bg-charcoal text-white rounded-full text-[15px] font-semibold hover:bg-rose-dark transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none"
              >
                {submitting ? "주문 처리중..." : "주문하기"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
