"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

// ==================== Public Actions ====================

export async function getEvents() {
  return prisma.event.findMany({
    orderBy: { createdAt: "desc" },
  })
}

export async function getEvent(id: string) {
  return prisma.event.findUnique({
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

export async function createEvent(formData: FormData) {
  await requireAdmin()

  const title = formData.get("title") as string
  const desc = (formData.get("desc") as string) || null
  const period = (formData.get("period") as string) || null
  const badge = (formData.get("badge") as string) || null
  const image = (formData.get("image") as string) || null
  const detail = (formData.get("detail") as string) || null

  const event = await prisma.event.create({
    data: { title, desc, period, badge, image, detail },
  })

  revalidatePath("/events")
  revalidatePath("/admin/events")

  return event
}

export async function updateEvent(id: string, formData: FormData) {
  await requireAdmin()

  const title = formData.get("title") as string
  const desc = (formData.get("desc") as string) || null
  const period = (formData.get("period") as string) || null
  const badge = (formData.get("badge") as string) || null
  const image = (formData.get("image") as string) || null
  const detail = (formData.get("detail") as string) || null

  const event = await prisma.event.update({
    where: { id },
    data: { title, desc, period, badge, image, detail },
  })

  revalidatePath("/events")
  revalidatePath("/admin/events")

  return event
}

export async function deleteEvent(id: string) {
  await requireAdmin()

  await prisma.event.delete({ where: { id } })

  revalidatePath("/events")
  revalidatePath("/admin/events")
}
