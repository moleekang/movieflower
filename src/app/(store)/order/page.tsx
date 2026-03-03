import { getProduct, getProducts } from "@/app/actions/product";
import FloatingButtons from "@/components/FloatingButtons";
import OrderForm from "./OrderForm";

export const metadata = { title: "빠른 주문 | 무비플라워" };

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ productId?: string; from?: string }>;
}) {
  const { productId, from } = await searchParams;

  // Single product order
  let singleProduct: { id: string; name: string; price: number; image: string } | null = null;
  if (productId) {
    const p = await getProduct(productId);
    if (p) {
      singleProduct = {
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.images[0]?.url ?? "/placeholder.jpg",
      };
    }
  }

  // Product dropdown options (for fallback/default)
  const allProducts = await getProducts();
  const productOptions = allProducts.map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.images[0]?.url ?? "/placeholder.jpg",
  }));

  return (
    <>
      <OrderForm
        product={singleProduct}
        products={productOptions}
        fromCart={from === "cart"}
      />
      <FloatingButtons />
    </>
  );
}
