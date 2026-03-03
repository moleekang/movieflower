"use client"

import { useState } from "react"
import { deleteAdminAccount } from "@/app/actions/admin-account"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function AccountDeleteButton({
  accountId,
  accountName,
}: {
  accountId: string
  accountName: string
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleDelete() {
    if (!confirm(`'${accountName}' 관리자 계정을 정말 삭제하시겠습니까?`)) {
      return
    }

    setLoading(true)
    try {
      await deleteAdminAccount(accountId)
      router.refresh()
    } catch (err) {
      alert(err instanceof Error ? err.message : "삭제 중 오류가 발생했습니다.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={handleDelete}
      disabled={loading}
    >
      {loading ? "삭제중..." : "삭제"}
    </Button>
  )
}
