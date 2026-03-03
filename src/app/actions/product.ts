"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

// ==================== Public Actions ====================

export async function getProducts(categorySlug?: string) {
  const where = categorySlug
    ? { category: { slug: categorySlug } }
    : {}

  return prisma.product.findMany({
    where,
    include: {
      images: { orderBy: { order: "asc" } },
      category: true,
    },
    orderBy: { createdAt: "desc" },
  })
}

export async function getProduct(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: {
      images: { orderBy: { order: "asc" } },
      category: true,
    },
  })
}

export async function getBestProducts() {
  return prisma.product.findMany({
    where: {
      badge: { not: null },
    },
    include: {
      images: { orderBy: { order: "asc" } },
      category: true,
    },
    take: 4,
    orderBy: { createdAt: "desc" },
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

export async function createProduct(formData: FormData) {
  await requireAdmin()

  const name = formData.get("name") as string
  const description = formData.get("description") as string | null
  const price = parseInt(formData.get("price") as string, 10)
  const originalPrice = formData.get("originalPrice")
    ? parseInt(formData.get("originalPrice") as string, 10)
    : null
  const badge = (formData.get("badge") as string) || null
  const badgeColor = (formData.get("badgeColor") as string) || null
  const ribbonText = (formData.get("ribbonText") as string) || null
  const categoryId = formData.get("categoryId") as string
  const imageUrls = formData.getAll("imageUrls") as string[]

  const product = await prisma.product.create({
    data: {
      name,
      description,
      price,
      originalPrice,
      badge,
      badgeColor,
      ribbonText,
      categoryId,
      images: {
        create: imageUrls.map((url, index) => ({
          url,
          order: index,
        })),
      },
    },
    include: { images: true },
  })

  revalidatePath("/products")
  revalidatePath("/admin/products")
  revalidatePath("/")

  return product
}

export async function updateProduct(id: string, formData: FormData) {
  await requireAdmin()

  const name = formData.get("name") as string
  const description = formData.get("description") as string | null
  const price = parseInt(formData.get("price") as string, 10)
  const originalPrice = formData.get("originalPrice")
    ? parseInt(formData.get("originalPrice") as string, 10)
    : null
  const badge = (formData.get("badge") as string) || null
  const badgeColor = (formData.get("badgeColor") as string) || null
  const ribbonText = (formData.get("ribbonText") as string) || null
  const categoryId = formData.get("categoryId") as string
  const imageUrls = formData.getAll("imageUrls") as string[]

  // Delete existing images and re-create
  await prisma.productImage.deleteMany({ where: { productId: id } })

  const product = await prisma.product.update({
    where: { id },
    data: {
      name,
      description,
      price,
      originalPrice,
      badge,
      badgeColor,
      ribbonText,
      categoryId,
      images: {
        create: imageUrls.map((url, index) => ({
          url,
          order: index,
        })),
      },
    },
    include: { images: true },
  })

  revalidatePath("/products")
  revalidatePath("/admin/products")
  revalidatePath("/")

  return product
}

export async function deleteProduct(id: string) {
  await requireAdmin()

  // ProductImage has onDelete: Cascade, so they'll be deleted automatically
  // But we also need to delete images from Blob storage
  const product = await prisma.product.findUnique({
    where: { id },
    include: { images: true },
  })

  if (!product) {
    throw new Error("상품을 찾을 수 없습니다.")
  }

  // Delete images from Vercel Blob
  const { deleteImage } = await import("@/lib/blob")
  for (const image of product.images) {
    try {
      await deleteImage(image.url)
    } catch {
      // Blob deletion failure is non-critical
      console.error(`Failed to delete blob image: ${image.url}`)
    }
  }

  await prisma.product.delete({ where: { id } })

  revalidatePath("/products")
  revalidatePath("/admin/products")
  revalidatePath("/")
}
