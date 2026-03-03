"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

// ==================== Public Actions ====================

export async function getNotices(take?: number) {
  return prisma.notice.findMany({
    orderBy: { createdAt: "desc" },
    ...(take ? { take } : {}),
  })
}

export async function getNotice(id: string) {
  return prisma.notice.findUnique({
    where: { id },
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

export async function createNotice(formData: FormData) {
  await requireAdmin()

  const title = formData.get("title") as string
  const content = formData.get("content") as string
  const tag = (formData.get("tag") as string) || null
  const tagColor = (formData.get("tagColor") as string) || null

  const notice = await prisma.notice.create({
    data: { title, content, tag, tagColor },
  })

  revalidatePath("/support/notice")
  revalidatePath("/admin/notices")

  return notice
}

export async function updateNotice(id: string, formData: FormData) {
  await requireAdmin()

  const title = formData.get("title") as string
  const content = formData.get("content") as string
  const tag = (formData.get("tag") as string) || null
  const tagColor = (formData.get("tagColor") as string) || null

  const notice = await prisma.notice.update({
    where: { id },
    data: { title, content, tag, tagColor },
  })

  revalidatePath("/support/notice")
  revalidatePath("/admin/notices")

  return notice
}

export async function deleteNotice(id: string) {
  await requireAdmin()

  await prisma.notice.delete({ where: { id } })

  revalidatePath("/support/notice")
  revalidatePath("/admin/notices")
}
