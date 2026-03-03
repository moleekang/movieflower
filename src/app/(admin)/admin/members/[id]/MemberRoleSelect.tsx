"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { updateMemberRole } from "@/app/actions/member"
import { Button } from "@/components/ui/button"

export default function MemberRoleSelect({
  userId,
  currentRole,
}: {
  userId: string
  currentRole: string
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function handleRoleChange(newRole: string) {
    if (newRole === currentRole) return

    startTransition(async () => {
      try {
        await updateMemberRole(userId, newRole)
        router.refresh()
      } catch (err) {
        alert(err instanceof Error ? err.message : "역할 변경 실패")
      }
    })
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm">역할 변경:</span>
      <div className="flex gap-2">
        <Button
          variant={currentRole === "user" ? "default" : "outline"}
          size="sm"
          disabled={isPending || currentRole === "user"}
          onClick={() => handleRoleChange("user")}
        >
          일반 회원
        </Button>
        <Button
          variant={currentRole === "admin" ? "default" : "outline"}
          size="sm"
          disabled={isPending || currentRole === "admin"}
          onClick={() => handleRoleChange("admin")}
        >
          관리자
        </Button>
      </div>
      {isPending && (
        <span className="text-xs text-muted-foreground">변경 중...</span>
      )}
    </div>
  )
}
