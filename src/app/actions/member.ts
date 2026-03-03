"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

async function requireAdmin() {
  const session = await auth()
  if (!session?.user || session.user.role !== "admin") {
    throw new Error("관리자 권한이 필요합니다.")
  }
  return session
}

export async function getMembers(filter?: {
  role?: string
  search?: string
  page?: number
  perPage?: number
}) {
  await requireAdmin()

  const page = filter?.page ?? 1
  const perPage = filter?.perPage ?? 20
  const skip = (page - 1) * perPage

  const where: Record<string, unknown> = {}
  if (filter?.role) {
    where.role = filter.role
  }
  if (filter?.search) {
    where.OR = [
      { name: { contains: filter.search } },
      { email: { contains: filter.search } },
    ]
  }

  const [members, total] = await Promise.all([
    prisma.user.findMany({
      where,
      include: {
        accounts: { select: { provider: true }, take: 1 },
        _count: { select: { orders: true } },
      },
      orderBy: { createdAt: "desc" },
      skip,
      take: perPage,
    }),
    prisma.user.count({ where }),
  ])

  return { members, total, page, perPage, totalPages: Math.ceil(total / perPage) }
}

export async function getMember(id: string) {
  await requireAdmin()

  return prisma.user.findUnique({
    where: { id },
    include: {
      accounts: { select: { provider: true } },
      orders: {
        take: 10,
        orderBy: { createdAt: "desc" },
        include: {
          items: {
            include: { product: { select: { name: true } } },
            take: 1,
          },
        },
      },
      _count: { select: { orders: true } },
    },
  })
}

export async function updateMemberRole(userId: string, role: string) {
  await requireAdmin()

  if (role !== "user" && role !== "admin") {
    throw new Error("유효하지 않은 역할입니다.")
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: { role },
  })

  revalidatePath("/admin/members")
  revalidatePath(`/admin/members/${userId}`)

  return user
}
