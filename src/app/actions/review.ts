"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

// ==================== Public Actions ====================

export async function getReviews() {
  return prisma.review.findMany({
    orderBy: { createdAt: "desc" },
  })
}

export async function getRecentReviews(limit: number = 6) {
  return prisma.review.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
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

export async function createReview(formData: FormData) {
  await requireAdmin()

  const stars = parseInt(formData.get("stars") as string, 10)
  if (stars < 1 || stars > 5 || !Number.isInteger(stars)) {
    throw new Error("별점은 1~5 사이의 정수여야 합니다.")
  }

  const text = formData.get("text") as string
  const author = formData.get("author") as string
  const productName = (formData.get("productName") as string) || null

  const review = await prisma.review.create({
    data: { stars, text, author, productName },
  })

  revalidatePath("/support/reviews")
  revalidatePath("/admin/reviews")
  revalidatePath("/")

  return review
}

export async function updateReview(id: string, formData: FormData) {
  await requireAdmin()

  const stars = parseInt(formData.get("stars") as string, 10)
  if (stars < 1 || stars > 5 || !Number.isInteger(stars)) {
    throw new Error("별점은 1~5 사이의 정수여야 합니다.")
  }

  const text = formData.get("text") as string
  const author = formData.get("author") as string
  const productName = (formData.get("productName") as string) || null

  const review = await prisma.review.update({
    where: { id },
    data: { stars, text, author, productName },
  })

  revalidatePath("/support/reviews")
  revalidatePath("/admin/reviews")
  revalidatePath("/")

  return review
}

export async function deleteReview(id: string) {
  await requireAdmin()

  await prisma.review.delete({ where: { id } })

  revalidatePath("/support/reviews")
  revalidatePath("/admin/reviews")
  revalidatePath("/")
}
