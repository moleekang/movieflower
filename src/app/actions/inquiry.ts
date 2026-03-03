"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

// ==================== Public Actions ====================

export async function createInquiry(formData: FormData) {
  const type = formData.get("type") as string
  const name = formData.get("name") as string
  const phone = formData.get("phone") as string
  const email = (formData.get("email") as string) || null
  const content = formData.get("content") as string

  if (!type || !name || !phone || !content) {
    throw new Error("필수 항목을 모두 입력해주세요.")
  }

  const inquiry = await prisma.inquiry.create({
    data: { type, name, phone, email, content },
  })

  revalidatePath("/admin/inquiries")

  return inquiry
}

// ==================== Admin Actions ====================

async function requireAdmin() {
  const session = await auth()
  if (!session?.user || session.user.role !== "admin") {
    throw new Error("관리자 권한이 필요합니다.")
  }
  return session
}

export async function getInquiries() {
  return prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  })
}

export async function getInquiry(id: string) {
  return prisma.inquiry.findUnique({
    where: { id },
  })
}

export async function answerInquiry(id: string, formData: FormData) {
  await requireAdmin()

  const answer = formData.get("answer") as string

  if (!answer) {
    throw new Error("답변 내용을 입력해주세요.")
  }

  const inquiry = await prisma.inquiry.update({
    where: { id },
    data: {
      answer,
      status: "answered",
      answeredAt: new Date(),
    },
  })

  revalidatePath("/admin/inquiries")

  return inquiry
}

export async function deleteInquiry(id: string) {
  await requireAdmin()

  await prisma.inquiry.delete({ where: { id } })

  revalidatePath("/admin/inquiries")
}
