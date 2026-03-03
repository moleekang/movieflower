"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

// ==================== Public Actions ====================

export async function getCategories() {
  return prisma.category.findMany({
    include: {
      _count: { select: { products: true } },
    },
    orderBy: { createdAt: "asc" },
  })
}

export async function getCategory(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
    include: {
      _count: { select: { products: true } },
    },
  })
}

// ==================== Admin Actions ====================

async function requireAdmin() {
  const session = await auth()
  if (!session?.user || session.user.role !== "admin") {
    throw new Error("관리자 권한이 필요합니다.")
  }
  return session
}

export async function createCategory(formData: FormData) {
  await requireAdmin()

  const name = formData.get("name") as string
  const slug = formData.get("slug") as string
  const description = (formData.get("description") as string) || null
  const image = (formData.get("image") as string) || null

  const category = await prisma.category.create({
    data: { name, slug, description, image },
  })

  revalidatePath("/products")
  revalidatePath("/admin/categories")
  revalidatePath("/")

  return category
}

export async function updateCategory(id: string, formData: FormData) {
  await requireAdmin()

  const name = formData.get("name") as string
  const slug = formData.get("slug") as string
  const description = (formData.get("description") as string) || null
  const image = (formData.get("image") as string) || null

  const category = await prisma.category.update({
    where: { id },
    data: { name, slug, description, image },
  })

  revalidatePath("/products")
  revalidatePath("/admin/categories")
  revalidatePath("/")

  return category
}

export async function deleteCategory(id: string) {
  await requireAdmin()

  // Check for existing products
  const productCount = await prisma.product.count({
    where: { categoryId: id },
  })

  if (productCount > 0) {
    throw new Error(
      `이 카테고리에 ${productCount}개의 상품이 있습니다. 상품을 먼저 삭제하거나 이동해주세요.`
    )
  }

  await prisma.category.delete({ where: { id } })

  revalidatePath("/products")
  revalidatePath("/admin/categories")
  revalidatePath("/")
}
