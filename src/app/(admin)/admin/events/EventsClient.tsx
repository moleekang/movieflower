"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from "@/app/actions/event"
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

type Event = Awaited<ReturnType<typeof getEvents>>[number]

export default function EventsClient({
  initialEvents,
}: {
  initialEvents: Event[]
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [events, setEvents] = useState(initialEvents)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Event | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Event | null>(null)
  const [error, setError] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [uploading, setUploading] = useState(false)

  function openCreate() {
    setEditing(null)
    setImageUrl("")
    setError("")
    setDialogOpen(true)
  }

  function openEdit(event: Event) {
    setEditing(event)
    setImageUrl(event.image ?? "")
    setError("")
    setDialogOpen(true)
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)
    try {
      const uploadForm = new FormData()
      uploadForm.append("file", files[0])

      const res = await fetch("/api/upload", {
        method: "POST",
        body: uploadForm,
      })

      if (!res.ok) {
        throw new Error("이미지 업로드에 실패했습니다.")
      }

      const data = await res.json()
      setImageUrl(data.url)
    } catch (err) {
      setError(err instanceof Error ? err.message : "업로드 오류")
    } finally {
      setUploading(false)
      e.target.value = ""
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")
    const formData = new FormData(e.currentTarget)
    formData.set("image", imageUrl)

    startTransition(async () => {
      try {
        if (editing) {
          await updateEvent(editing.id, formData)
        } else {
          await createEvent(formData)
        }
        setDialogOpen(false)
        const updated = await getEvents()
        setEvents(updated)
        router.refresh()
      } catch (err) {
        setError(err instanceof Error ? err.message : "오류가 발생했습니다.")
      }
    })
  }

  async function handleDelete(event: Event) {
    startTransition(async () => {
      try {
        await deleteEvent(event.id)
        setDeleteTarget(null)
        const updated = await getEvents()
        setEvents(updated)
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
        <h1 className="text-2xl font-bold">이벤트 관리</h1>
        <Button onClick={openCreate}>새 이벤트</Button>
      </div>

      {error && (
        <div className="mb-4 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>이벤트 목록</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이미지</TableHead>
                <TableHead>제목</TableHead>
                <TableHead>뱃지</TableHead>
                <TableHead>기간</TableHead>
                <TableHead>작성일</TableHead>
                <TableHead className="text-right">관리</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground">
                    이벤트가 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                events.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell>
                      {event.image ? (
                        <Image
                          src={event.image}
                          alt={event.title}
                          width={60}
                          height={40}
                          className="rounded object-cover"
                        />
                      ) : (
                        <span className="text-sm text-muted-foreground">없음</span>
                      )}
                    </TableCell>
                    <TableCell className="font-medium">{event.title}</TableCell>
                    <TableCell>
                      {event.badge && (
                        <Badge variant="secondary">{event.badge}</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {event.period ?? "-"}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {event.createdAt.toLocaleDateString("ko-KR")}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => openEdit(event)}>
                          수정
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setDeleteTarget(event)}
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
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "이벤트 수정" : "새 이벤트"}</DialogTitle>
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
                <Label htmlFor="desc">설명</Label>
                <Textarea
                  id="desc"
                  name="desc"
                  defaultValue={editing?.desc ?? ""}
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="period">기간</Label>
                  <Input
                    id="period"
                    name="period"
                    defaultValue={editing?.period ?? ""}
                    placeholder="예: 3/1 ~ 3/31"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="badge">뱃지</Label>
                  <Input
                    id="badge"
                    name="badge"
                    defaultValue={editing?.badge ?? ""}
                    placeholder="예: 진행중, 마감임박"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>이미지</Label>
                {imageUrl && (
                  <div className="relative">
                    <Image
                      src={imageUrl}
                      alt="이벤트 이미지"
                      width={400}
                      height={200}
                      className="rounded border object-cover"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute right-1 top-1"
                      onClick={() => setImageUrl("")}
                    >
                      ✕
                    </Button>
                  </div>
                )}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-accent">
                  {uploading ? "업로드 중..." : "이미지 선택"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                    disabled={uploading}
                  />
                </label>
              </div>
              <div className="space-y-2">
                <Label htmlFor="detail">상세 내용</Label>
                <Textarea
                  id="detail"
                  name="detail"
                  defaultValue={editing?.detail ?? ""}
                  rows={5}
                  placeholder="이벤트 상세 내용"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                취소
              </Button>
              <Button type="submit" disabled={isPending || uploading}>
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
            <DialogTitle>이벤트 삭제</DialogTitle>
          </DialogHeader>
          <p className="py-4 text-sm text-muted-foreground">
            &apos;{deleteTarget?.title}&apos; 이벤트를 삭제하시겠습니까?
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
