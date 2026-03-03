import { notFound } from "next/navigation"
import { getMember } from "@/app/actions/member"
import { Badge } from "@/components/ui/badge"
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
import MemberRoleSelect from "./MemberRoleSelect"

const STATUS_LABELS: Record<string, string> = {
  pending: "주문접수",
  paid: "결제완료",
  shipping: "배송중",
  delivered: "배송완료",
  cancelled: "취소",
}

export default async function MemberDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const member = await getMember(id)

  if (!member) {
    notFound()
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">회원 상세</h1>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Member Info */}
        <Card>
          <CardHeader>
            <CardTitle>회원 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <InfoRow label="이름" value={member.name ?? "-"} />
            <InfoRow label="이메일" value={member.email} />
            <InfoRow
              label="가입경로"
              value={member.accounts.map((a) => a.provider).join(", ") || "credentials"}
            />
            <InfoRow
              label="가입일"
              value={member.createdAt.toLocaleDateString("ko-KR")}
            />
            <InfoRow label="총 주문" value={`${member._count.orders}건`} />
          </CardContent>
        </Card>

        {/* Role Management */}
        <Card>
          <CardHeader>
            <CardTitle>역할 관리</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">현재 역할:</span>
              <Badge variant={member.role === "admin" ? "default" : "secondary"}>
                {member.role === "admin" ? "관리자" : "일반 회원"}
              </Badge>
            </div>
            <Separator className="my-4" />
            <MemberRoleSelect userId={member.id} currentRole={member.role} />
          </CardContent>
        </Card>
      </div>

      <Separator className="my-6" />

      {/* Order History */}
      <Card>
        <CardHeader>
          <CardTitle>주문 내역 (최근 10건)</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>주문번호</TableHead>
                <TableHead>상품</TableHead>
                <TableHead className="text-right">금액</TableHead>
                <TableHead>상태</TableHead>
                <TableHead>일시</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {member.orders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                    주문 내역이 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                member.orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono text-sm">
                      {order.orderNumber}
                    </TableCell>
                    <TableCell>
                      {order.items[0]?.product?.name ?? "알 수 없음"}
                    </TableCell>
                    <TableCell className="text-right">
                      {order.totalAmount.toLocaleString()}원
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {STATUS_LABELS[order.status] ?? order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {order.createdAt.toLocaleDateString("ko-KR")}
                    </TableCell>
                  </TableRow>
                ))
              )}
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
