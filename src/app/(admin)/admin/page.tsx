import { prisma } from "@/lib/prisma"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const STATUS_LABELS: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  pending: { label: "주문접수", variant: "outline" },
  paid: { label: "결제완료", variant: "default" },
  shipping: { label: "배송중", variant: "secondary" },
  delivered: { label: "배송완료", variant: "default" },
  cancelled: { label: "취소", variant: "destructive" },
}

export default async function AdminDashboard() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [totalProducts, todayOrders, totalMembers, totalRevenue, recentOrders] =
    await Promise.all([
      prisma.product.count(),
      prisma.order.count({
        where: { createdAt: { gte: today } },
      }),
      prisma.user.count(),
      prisma.order.aggregate({
        _sum: { totalAmount: true },
        where: { status: { not: "cancelled" } },
      }),
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          items: {
            include: { product: { select: { name: true } } },
            take: 1,
          },
        },
      }),
    ])

  const stats = [
    {
      title: "총 상품",
      value: totalProducts.toLocaleString(),
      desc: "등록된 상품 수",
      icon: "🌸",
    },
    {
      title: "오늘 주문",
      value: todayOrders.toLocaleString(),
      desc: "오늘 접수된 주문",
      icon: "📦",
    },
    {
      title: "총 회원",
      value: totalMembers.toLocaleString(),
      desc: "가입된 회원 수",
      icon: "👥",
    },
    {
      title: "총 매출",
      value: `${(totalRevenue._sum.totalAmount ?? 0).toLocaleString()}원`,
      desc: "취소 제외 총액",
      icon: "💰",
    },
  ]

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">대시보드</h1>

      {/* Stats Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <span className="text-2xl">{stat.icon}</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <CardDescription>{stat.desc}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle>최근 주문</CardTitle>
          <CardDescription>최근 5건의 주문 내역</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>주문번호</TableHead>
                <TableHead>상품</TableHead>
                <TableHead>금액</TableHead>
                <TableHead>상태</TableHead>
                <TableHead>일시</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                    주문 내역이 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                recentOrders.map((order) => {
                  const productName =
                    order.items[0]?.product?.name ?? "알 수 없음"
                  const itemCount = order.items.length
                  const statusInfo = STATUS_LABELS[order.status] ?? {
                    label: order.status,
                    variant: "outline" as const,
                  }

                  return (
                    <TableRow key={order.id}>
                      <TableCell className="font-mono text-sm">
                        {order.orderNumber}
                      </TableCell>
                      <TableCell>
                        {productName}
                        {itemCount > 1 && (
                          <span className="text-muted-foreground">
                            {" "}
                            외 {itemCount - 1}건
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        {order.totalAmount.toLocaleString()}원
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusInfo.variant}>
                          {statusInfo.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {order.createdAt.toLocaleDateString("ko-KR")}
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
