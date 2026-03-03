"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import {
  getReviews,
  createReview,
  updateReview,
  deleteReview,
} from "@/app/actions/review"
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

type Review = Awaited<ReturnType<typeof getReviews>>[number]

function StarDisplay({ count }: { count: number }) {
  return (
    <span className="text-yellow-500">
      {"★".repeat(count)}
      {"☆".repeat(5 - count)}
    </span>
  )
}

export default function ReviewsClient({
  initialReviews,
}: {
  initialReviews: Review[]
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [reviews, setReviews] = useState(initialReviews)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Review | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Review | null>(null)
  const [error, setError] = useState("")

  function openCreate() {
    setEditing(null)
    setError("")
    setDialogOpen(true)
  }

  function openEdit(review: Review) {
    setEditing(review)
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
          await updateReview(editing.id, formData)
        } else {
          await createReview(formData)
        }
        setDialogOpen(false)
        const updated = await getReviews()
        setReviews(updated)
        router.refresh()
      } catch (err) {
        setError(err instanceof Error ? err.message : "오류가 발생했습니다.")
      }
    })
  }

  async function handleDelete(review: Review) {
    startTransition(async () => {
      try {
        await deleteReview(review.id)
        setDeleteTarget(null)
        const updated = await getReviews()
        setReviews(updated)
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
        <h1 className="text-2xl font-bold">리뷰 관리</h1>
        <Button onClick={openCreate}>새 리뷰</Button>
      </div>

      {error && (
        <div className="mb-4 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>리뷰 목록</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>별점</TableHead>
                <TableHead>작성자</TableHead>
                <TableHead>상품명</TableHead>
                <TableHead>내용</TableHead>
                <TableHead>작성일</TableHead>
                <TableHead className="text-right">관리</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reviews.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground">
                    리뷰가 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                reviews.map((review) => (
                  <TableRow key={review.id}>
                    <TableCell>
                      <StarDisplay count={review.stars} />
                    </TableCell>
                    <TableCell className="font-medium">{review.author}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {review.productName ?? "-"}
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                      {review.text}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {review.createdAt.toLocaleDateString("ko-KR")}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => openEdit(review)}>
                          수정
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setDeleteTarget(review)}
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
            <DialogTitle>{editing ? "리뷰 수정" : "새 리뷰"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} key={editing?.id ?? 'new'}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="stars">별점</Label>
                <select
                  id="stars"
                  name="stars"
                  required
                  defaultValue={editing?.stars ?? 5}
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {"★".repeat(n)}{"☆".repeat(5 - n)} ({n}점)
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="author">작성자</Label>
                  <Input
                    id="author"
                    name="author"
                    required
                    defaultValue={editing?.author ?? ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="productName">상품명</Label>
                  <Input
                    id="productName"
                    name="productName"
                    defaultValue={editing?.productName ?? ""}
                    placeholder="선택 사항"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="text">내용</Label>
                <Textarea
                  id="text"
                  name="text"
                  required
                  defaultValue={editing?.text ?? ""}
                  rows={4}
                />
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
            <DialogTitle>리뷰 삭제</DialogTitle>
          </DialogHeader>
          <p className="py-4 text-sm text-muted-foreground">
            {deleteTarget?.author}님의 리뷰를 삭제하시겠습니까?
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
