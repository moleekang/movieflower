"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { updateAdminAccount } from "@/app/actions/admin-account"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface AdminAccount {
  id: string
  name: string | null
  loginId: string | null
  email: string
  role: string
  createdAt: Date
}

export default function AdminAccountEditForm({ account }: { account: AdminAccount }) {
  const router = useRouter()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string
    const loginId = formData.get("loginId") as string
    const password = formData.get("password") as string
    const passwordConfirm = formData.get("passwordConfirm") as string

    if (password && password !== passwordConfirm) {
      setError("비밀번호가 일치하지 않습니다.")
      setLoading(false)
      return
    }

    try {
      await updateAdminAccount(account.id, {
        name,
        loginId,
        password: password || undefined,
      })
      router.push("/admin/accounts")
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "수정 중 오류가 발생했습니다.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="max-w-lg">
      <CardHeader>
        <CardTitle>계정 정보 수정</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
              이름
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={account.name ?? ""}
              className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <div>
            <label htmlFor="loginId" className="mb-1.5 block text-sm font-medium">
              아이디
            </label>
            <input
              id="loginId"
              name="loginId"
              type="text"
              required
              defaultValue={account.loginId ?? ""}
              className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
              새 비밀번호 <span className="text-muted-foreground font-normal">(변경 시에만 입력)</span>
            </label>
            <input
              id="password"
              name="password"
              type="password"
              minLength={8}
              placeholder="8자 이상 (미입력시 유지)"
              className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <div>
            <label htmlFor="passwordConfirm" className="mb-1.5 block text-sm font-medium">
              비밀번호 확인
            </label>
            <input
              id="passwordConfirm"
              name="passwordConfirm"
              type="password"
              minLength={8}
              placeholder="새 비밀번호 확인"
              className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={loading}>
              {loading ? "저장 중..." : "저장"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/admin/accounts")}
            >
              취소
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
