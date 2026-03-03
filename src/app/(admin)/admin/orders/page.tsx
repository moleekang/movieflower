import Link from "next/link"
import { getOrders } from "@/app/actions/order"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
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

const STATUS_OPTIONS = [
  { value: "", label: "전체" },
  { value: "pending", label: "주문접수" },
  { value: "paid", label: "결제완료" },
  { value: "shipping", label: "배송중" },
  { value: "delivered", label: "배송완료" },
  { value: "cancelled", label: "취소" },
]

const STATUS_LABELS: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  pending: { label: "주문접수", variant: "outline" },
  paid: { label: "결제완료", variant: "default" },
  shipping: { label: "배송중", variant: "secondary" },
  delivered: { label: "배송완료", variant: "default" },
  cancelled: { label: "취소", variant: "destructive" },
}

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string; page?: string }>
}) {
  const params = await searchParams
  const status = params.status ?? ""
  const search = params.q ?? ""
  const page = parseInt(params.page ?? "1", 10)

  const result = await getOrders({
    status: status || undefined,
    search: search || undefined,
    page,
    perPage: 20,
  })

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">주문 관리</h1>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <form method="GET" className="flex flex-wrap gap-4">
            <select
              name="status"
              defaultValue={status}
              className="rounded-md border bg-background px-3 py-2 text-sm"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <input
              name="q"
              type="text"
              defaultValue={search}
              placeholder="주문번호 또는 주문자명"
              className="rounded-md border bg-background px-3 py-2 text-sm"
            />
            <Button type="submit" variant="secondary" size="sm">
              검색
            </Button>
            {(status || search) && (
              <Link href="/admin/orders">
                <Button type="button" variant="ghost" size="sm">
                  초기화
                </Button>
              </Link>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            주문 목록 ({result.total}건)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>주문번호</TableHead>
                <TableHead>주문자</TableHead>
                <TableHead>상품</TableHead>
                <TableHead className="text-right">금액</TableHead>
                <TableHead>결제수단</TableHead>
                <TableHead>상태</TableHead>
                <TableHead>주문일시</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {result.orders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground">
                    주문 내역이 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                result.orders.map((order) => {
                  const productName =
                    order.items[0]?.product?.name ?? "알 수 없음"
                  const statusInfo = STATUS_LABELS[order.status] ?? {
                    label: order.status,
                    variant: "outline" as const,
                  }

                  return (
                    <TableRow key={order.id}>
                      <TableCell>
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="font-mono text-sm text-primary hover:underline"
                        >
                          {order.orderNumber}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <div>{order.ordererName}</div>
                        <div className="text-xs text-muted-foreground">
                          {order.ordererPhone}
                        </div>
                      </TableCell>
                      <TableCell>{productName}</TableCell>
                      <TableCell className="text-right">
                        {order.totalAmount.toLocaleString()}원
                      </TableCell>
                      <TableCell className="text-sm">{order.paymentMethod}</TableCell>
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

          {/* Pagination */}
          {result.totalPages > 1 && (
            <div className="mt-4 flex items-center justify-center gap-2">
              {page > 1 && (
                <Link
                  href={`/admin/orders?status=${status}&q=${search}&page=${page - 1}`}
                >
                  <Button variant="outline" size="sm">
                    이전
                  </Button>
                </Link>
              )}
              <span className="text-sm text-muted-foreground">
                {page} / {result.totalPages}
              </span>
              {page < result.totalPages && (
                <Link
                  href={`/admin/orders?status=${status}&q=${search}&page=${page + 1}`}
                >
                  <Button variant="outline" size="sm">
                    다음
                  </Button>
                </Link>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
