import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import ProductForm from "../../_components/ProductForm"

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const [product, categories] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: { order: "asc" } },
      },
    }),
    prisma.category.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
  ])

  if (!product) {
    notFound()
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">상품 수정</h1>
      <ProductForm categories={categories} product={product} />
    </div>
  )
}
