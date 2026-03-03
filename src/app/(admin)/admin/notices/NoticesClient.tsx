"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import {
  getNotices,
  createNotice,
  updateNotice,
  deleteNotice,
} from "@/app/actions/notice"
import { Button } from "@/components/ui/button"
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type Notice = Awaited<ReturnType<typeof getNotices>>[number]

const TAG_COLORS = [
  { value: "bg-blue-100 text-blue-800", label: "파란색" },
  { value: "bg-red-100 text-red-800", label: "빨간색" },
  { value: "bg-green-100 text-green-800", label: "초록색" },
  { value: "bg-yellow-100 text-yellow-800", label: "노란색" },
  { value: "bg-purple-100 text-purple-800", label: "보라색" },
]

export default function NoticesClient({
  initialNotices,
}: {
  initialNotices: Notice[]
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [notices, setNotices] = useState(initialNotices)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Notice | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Notice | null>(null)
  const [error, setError] = useState("")

  function openCreate() {
    setEditing(null)
    setError("")
    setDialogOpen(true)
  }

  function openEdit(notice: Notice) {
    setEditing(notice)
    setError("")
    setDialogOpen(true)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")
    const formData = new FormData(e.currentTarget)

    startTransition(async () => {
      try {
        if (editing) {
          await updateNotice(editing.id, formData)
        } else {
          await createNotice(formData)
        }
        setDialogOpen(false)
        const updated = await getNotices()
        setNotices(updated)
        router.refresh()
      } catch (err) {
        setError(err instanceof Error ? err.message : "오류가 발생했습니다.")
      }
    })
  }

  async function handleDelete(notice: Notice) {
    startTransition(async () => {
      try {
        await deleteNotice(notice.id)
        setDeleteTarget(null)
        const updated = await getNotices()
        setNotices(updated)
        router.refresh()
      } catch (err) {
        setError(err instanceof Error ? err.message : "삭제 중 오류가 발생했습니다.")
        setDeleteTarget(null)
      }
    })
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">공지 관리</h1>
        <Button onClick={openCreate}>새 공지</Button>
      </div>

      {error && (
        <div className="mb-4 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>공지 목록</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>제목</TableHead>
                <TableHead>태그</TableHead>
                <TableHead>내용</TableHead>
                <TableHead>작성일</TableHead>
                <TableHead className="text-right">관리</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {notices.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                    공지가 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                notices.map((notice) => (
                  <TableRow key={notice.id}>
                    <TableCell className="font-medium">{notice.title}</TableCell>
                    <TableCell>
                      {notice.tag && (
                        <Badge variant="secondary">{notice.tag}</Badge>
                      )}
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                      {notice.content}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {notice.createdAt.toLocaleDateString("ko-KR")}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => openEdit(notice)}>
                          수정
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setDeleteTarget(notice)}
                        >
                          삭제
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "공지 수정" : "새 공지"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} key={editing?.id ?? 'new'}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">제목</Label>
                <Input
                  id="title"
                  name="title"
                  required
                  defaultValue={editing?.title ?? ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">내용</Label>
                <Textarea
                  id="content"
                  name="content"
                  required
                  defaultValue={editing?.content ?? ""}
                  rows={6}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tag">태그</Label>
                  <Input
                    id="tag"
                    name="tag"
                    defaultValue={editing?.tag ?? ""}
                    placeholder="예: 공지, 이벤트"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tagColor">태그 색상</Label>
                  <select
                    id="tagColor"
                    name="tagColor"
                    defaultValue={editing?.tagColor ?? ""}
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                  >
                    <option value="">기본</option>
                    {TAG_COLORS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                취소
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "저장 중..." : "저장"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>공지 삭제</DialogTitle>
          </DialogHeader>
          <p className="py-4 text-sm text-muted-foreground">
            &apos;{deleteTarget?.title}&apos; 공지를 삭제하시겠습니까?
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              취소
            </Button>
            <Button
              variant="destructive"
              disabled={isPending}
              onClick={() => deleteTarget && handleDelete(deleteTarget)}
            >
              {isPending ? "삭제 중..." : "삭제"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
