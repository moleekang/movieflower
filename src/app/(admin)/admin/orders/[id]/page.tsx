import { notFound } from "next/navigation"
import { getOrder } from "@/app/actions/order"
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
import { Separator } from "@/components/ui/separator"
import OrderStatusSelect from "./OrderStatusSelect"

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const order = await getOrder(id)

  if (!order) {
    notFound()
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">주문 상세</h1>
        <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Order Info */}
        <Card>
          <CardHeader>
            <CardTitle>주문 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <InfoRow label="주문번호" value={order.orderNumber} />
            <InfoRow
              label="주문일시"
              value={order.createdAt.toLocaleString("ko-KR")}
            />
            <InfoRow label="결제수단" value={order.paymentMethod} />
            <InfoRow
              label="총 금액"
              value={`${order.totalAmount.toLocaleString()}원`}
            />
          </CardContent>
        </Card>

        {/* Orderer Info */}
        <Card>
          <CardHeader>
            <CardTitle>주문자 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <InfoRow label="이름" value={order.ordererName} />
            <InfoRow label="연락처" value={order.ordererPhone} />
            <InfoRow label="이메일" value={order.ordererEmail ?? "-"} />
            {order.user && (
              <InfoRow label="회원" value={`${order.user.name ?? "-"} (${order.user.email})`} />
            )}
          </CardContent>
        </Card>

        {/* Delivery Info */}
        <Card>
          <CardHeader>
            <CardTitle>배송 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <InfoRow label="수신인" value={order.recipientName} />
            <InfoRow label="연락처" value={order.recipientPhone} />
            <InfoRow label="주소" value={order.recipientAddress} />
            <InfoRow label="배송일" value={order.deliveryDate ?? "-"} />
            <InfoRow label="리본문구" value={order.ribbonText ?? "-"} />
            <InfoRow label="요청사항" value={order.memo ?? "-"} />
          </CardContent>
        </Card>
      </div>

      <Separator className="my-6" />

      {/* Order Items */}
      <Card>
        <CardHeader>
          <CardTitle>주문 상품</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>상품명</TableHead>
                <TableHead className="text-center">수량</TableHead>
                <TableHead className="text-right">단가</TableHead>
                <TableHead className="text-right">소계</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.product?.name ?? "삭제된 상품"}</TableCell>
                  <TableCell className="text-center">{item.quantity}</TableCell>
                  <TableCell className="text-right">
                    {item.price.toLocaleString()}원
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {(item.price * item.quantity).toLocaleString()}원
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={3} className="text-right font-bold">
                  합계
                </TableCell>
                <TableCell className="text-right font-bold">
                  {order.totalAmount.toLocaleString()}원
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  )
}
