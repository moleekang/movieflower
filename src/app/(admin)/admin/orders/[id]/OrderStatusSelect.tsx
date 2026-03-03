"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { updateOrderStatus } from "@/app/actions/order"

const STATUS_OPTIONS = [
  { value: "pending", label: "주문접수" },
  { value: "paid", label: "결제완료" },
  { value: "shipping", label: "배송중" },
  { value: "delivered", label: "배송완료" },
  { value: "cancelled", label: "취소" },
]

export default function OrderStatusSelect({
  orderId,
  currentStatus,
}: {
  orderId: string
  currentStatus: string
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value
    if (newStatus === currentStatus) return

    startTransition(async () => {
      try {
        await updateOrderStatus(orderId, newStatus)
        router.refresh()
      } catch (err) {
        alert(err instanceof Error ? err.message : "상태 변경 실패")
      }
    })
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground">상태:</span>
      <select
        value={currentStatus}
        onChange={handleChange}
        disabled={isPending}
        className="rounded-md border bg-background px-3 py-1.5 text-sm"
      >
        {STATUS_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {isPending && (
        <span className="text-xs text-muted-foreground">변경 중...</span>
      )}
    </div>
  )
}
