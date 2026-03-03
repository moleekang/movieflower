import { prisma } from "@/lib/prisma"
import ProductForm from "../_components/ProductForm"

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  })

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">새 상품 등록</h1>
      <ProductForm categories={categories} />
    </div>
  )
}
