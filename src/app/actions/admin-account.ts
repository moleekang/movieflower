"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"
import bcrypt from "bcryptjs"

async function requireAdmin() {
  const session = await auth()
  if (!session?.user || session.user.role !== "admin") {
    throw new Error("관리자 권한이 필요합니다.")
  }
  return session
}

export async function getAdminAccounts(filter?: {
  search?: string
  page?: number
  perPage?: number
}) {
  await requireAdmin()

  const page = filter?.page ?? 1
  const perPage = filter?.perPage ?? 20
  const skip = (page - 1) * perPage

  const where: Record<string, unknown> = {
    role: "admin",
  }
  if (filter?.search) {
    where.OR = [
      { name: { contains: filter.search } },
      { loginId: { contains: filter.search } },
    ]
  }

  const [admins, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        loginId: true,
        role: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
      skip,
      take: perPage,
    }),
    prisma.user.count({ where }),
  ])

  return { admins, total, page, perPage, totalPages: Math.ceil(total / perPage) }
}

export async function getAdminAccount(id: string) {
  await requireAdmin()

  return prisma.user.findUnique({
    where: { id, role: "admin" },
    select: {
      id: true,
      name: true,
      email: true,
        loginId: true,
      role: true,
      createdAt: true,
    },
  })
}

export async function createAdminAccount(data: {
  loginId: string
  name: string
  password: string
}) {
  await requireAdmin()

  const existing = await prisma.user.findUnique({
    where: { loginId: data.loginId },
  })
  if (existing) {
    throw new Error("이미 사용 중인 아이디입니다.")
  }

  if (data.password.length < 8) {
    throw new Error("비밀번호는 8자 이상이어야 합니다.")
  }

  const hashedPassword = await bcrypt.hash(data.password, 12)

  const admin = await prisma.user.create({
    data: {
      loginId: data.loginId,
      email: `${data.loginId}@admin.movieflower.kr`,
      name: data.name,
      password: hashedPassword,
      role: "admin",
    },
  })

  revalidatePath("/admin/accounts")
  return admin
}

export async function updateAdminAccount(
  id: string,
  data: {
    name?: string
    loginId?: string
    password?: string
  }
) {
  await requireAdmin()

  const updateData: Record<string, unknown> = {}

  if (data.name !== undefined) {
    updateData.name = data.name
  }

  if (data.loginId !== undefined) {
    const existing = await prisma.user.findFirst({
      where: { loginId: data.loginId, NOT: { id } },
    })
    if (existing) {
      throw new Error("이미 사용 중인 아이디입니다.")
    }
    updateData.loginId = data.loginId
  }

  if (data.password && data.password.length > 0) {
    if (data.password.length < 8) {
      throw new Error("비밀번호는 8자 이상이어야 합니다.")
    }
    updateData.password = await bcrypt.hash(data.password, 12)
  }

  const user = await prisma.user.update({
    where: { id },
    data: updateData,
  })

  revalidatePath("/admin/accounts")
  revalidatePath(`/admin/accounts/${id}`)

  return user
}

export async function deleteAdminAccount(id: string) {
  const session = await requireAdmin()

  if (session.user.id === id) {
    throw new Error("자기 자신의 계정은 삭제할 수 없습니다.")
  }

  // Check the count of admins — don't delete if last one
  const adminCount = await prisma.user.count({ where: { role: "admin" } })
  if (adminCount <= 1) {
    throw new Error("마지막 관리자 계정은 삭제할 수 없습니다.")
  }

  await prisma.user.delete({ where: { id } })

  revalidatePath("/admin/accounts")
}
