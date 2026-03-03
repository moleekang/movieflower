"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

interface OrderItemInput {
  productId: string;
  quantity: number;
  price: number;
}

interface CreateOrderInput {
  ordererName: string;
  ordererPhone: string;
  ordererEmail?: string;
  recipientName: string;
  recipientPhone: string;
  recipientAddress: string;
  deliveryDate?: string;
  ribbonText?: string;
  memo?: string;
  paymentMethod: string;
  items: OrderItemInput[];
}

function generateOrderNumber(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = String(Math.floor(Math.random() * 100000)).padStart(5, "0");
  return `MF-${y}${m}${d}-${rand}`;
}

export async function createOrder(
  data: CreateOrderInput
): Promise<{ success: true; orderNumber: string } | { success: false; error: string }> {
  try {
    // Validate required fields
    if (!data.ordererName.trim()) return { success: false, error: "주문자 이름을 입력해주세요." };
    if (!data.ordererPhone.trim()) return { success: false, error: "주문자 연락처를 입력해주세요." };
    if (!data.recipientName.trim()) return { success: false, error: "받으시는 분 이름을 입력해주세요." };
    if (!data.recipientPhone.trim()) return { success: false, error: "받으시는 분 연락처를 입력해주세요." };
    if (!data.recipientAddress.trim()) return { success: false, error: "배송지 주소를 입력해주세요." };
    if (data.items.length === 0) return { success: false, error: "주문 상품이 없습니다." };

    // Get user ID if logged in
    let userId: string | null = null;
    try {
      const session = await auth();
      if (session?.user?.id) {
        userId = session.user.id;
      }
    } catch {
      // Not logged in — guest order
    }

    const orderNumber = generateOrderNumber();
    const totalAmount = data.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = await prisma.order.create({
      data: {
        orderNumber,
        ordererName: data.ordererName.trim(),
        ordererPhone: data.ordererPhone.trim(),
        ordererEmail: data.ordererEmail?.trim() || null,
        recipientName: data.recipientName.trim(),
        recipientPhone: data.recipientPhone.trim(),
        recipientAddress: data.recipientAddress.trim(),
        deliveryDate: data.deliveryDate || null,
        ribbonText: data.ribbonText?.trim() || null,
        memo: data.memo?.trim() || null,
        paymentMethod: data.paymentMethod,
        totalAmount,
        status: "pending",
        userId,
        items: {
          create: data.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
    });

    revalidatePath("/admin/orders");

    return { success: true, orderNumber: order.orderNumber };
  } catch (error) {
    console.error("Order creation failed:", error);
    return { success: false, error: "주문 처리 중 오류가 발생했습니다." };
  }
}

// ==================== Admin Actions ====================

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    throw new Error("관리자 권한이 필요합니다.");
  }
  return session;
}

const VALID_STATUSES = ["pending", "paid", "shipping", "delivered", "cancelled"] as const;

export async function getOrders(filter?: {
  status?: string;
  search?: string;
  page?: number;
  perPage?: number;
}) {
  await requireAdmin();

  const page = filter?.page ?? 1;
  const perPage = filter?.perPage ?? 20;
  const skip = (page - 1) * perPage;

  const where: Record<string, unknown> = {};
  if (filter?.status && VALID_STATUSES.includes(filter.status as typeof VALID_STATUSES[number])) {
    where.status = filter.status;
  }
  if (filter?.search) {
    where.OR = [
      { orderNumber: { contains: filter.search } },
      { ordererName: { contains: filter.search } },
    ];
  }

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        items: {
          include: { product: { select: { name: true } } },
          take: 1,
        },
      },
      orderBy: { createdAt: "desc" },
      skip,
      take: perPage,
    }),
    prisma.order.count({ where }),
  ]);

  return { orders, total, page, perPage, totalPages: Math.ceil(total / perPage) };
}

export async function getOrder(id: string) {
  await requireAdmin();

  return prisma.order.findUnique({
    where: { id },
    include: {
      items: {
        include: { product: { select: { name: true } } },
      },
      user: { select: { id: true, name: true, email: true } },
    },
  });
}

export async function updateOrderStatus(orderId: string, status: string) {
  await requireAdmin();

  if (!VALID_STATUSES.includes(status as typeof VALID_STATUSES[number])) {
    throw new Error("유효하지 않은 주문 상태입니다.");
  }

  const order = await prisma.order.update({
    where: { id: orderId },
    data: { status },
  });

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${orderId}`);

  return order;
}
