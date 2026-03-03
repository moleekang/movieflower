"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import {
  getInquiries,
  answerInquiry,
  deleteInquiry,
} from "@/app/actions/inquiry"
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
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

type Inquiry = Awaited<ReturnType<typeof getInquiries>>[number]

export default function InquiriesClient({
  initialInquiries,
}: {
  initialInquiries: Inquiry[]
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [inquiries, setInquiries] = useState(initialInquiries)
  const [detailTarget, setDetailTarget] = useState<Inquiry | null>(null)
  const [answerTarget, setAnswerTarget] = useState<Inquiry | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Inquiry | null>(null)
  const [error, setError] = useState("")

  async function handleAnswer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!answerTarget) return
    setError("")
    const formData = new FormData(e.currentTarget)

    startTransition(async () => {
      try {
        await answerInquiry(answerTarget.id, formData)
        setAnswerTarget(null)
        const updated = await getInquiries()
        setInquiries(updated)
        router.refresh()
      } catch (err) {
        setError(err instanceof Error ? err.message : "오류가 발생했습니다.")
      }
    })
  }

  async function handleDelete(inquiry: Inquiry) {
    startTransition(async () => {
      try {
        await deleteInquiry(inquiry.id)
        setDeleteTarget(null)
        const updated = await getInquiries()
        setInquiries(updated)
        router.refresh()
      } catch (err) {
        setError(err instanceof Error ? err.message : "삭제 중 오류가 발생했습니다.")
        setDeleteTarget(null)
      }
    })
  }

  function openAnswer(inquiry: Inquiry) {
    setAnswerTarget(inquiry)
    setError("")
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">1:1 문의 관리</h1>
        <Badge variant="secondary" className="text-sm">
          총 {inquiries.length}건
        </Badge>
      </div>

      {error && (
        <div className="mb-4 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>문의 목록</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>유형</TableHead>
                <TableHead>이름</TableHead>
                <TableHead>연락처</TableHead>
                <TableHead>내용</TableHead>
                <TableHead>상태</TableHead>
                <TableHead>접수일</TableHead>
                <TableHead className="text-right">관리</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inquiries.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground">
                    접수된 문의가 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                inquiries.map((inquiry) => (
                  <TableRow key={inquiry.id}>
                    <TableCell>
                      <Badge variant="outline" className="text-xs whitespace-nowrap">
                        {inquiry.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium whitespace-nowrap">{inquiry.name}</TableCell>
                    <TableCell className="text-sm whitespace-nowrap">{inquiry.phone}</TableCell>
                    <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                      {inquiry.content}
                    </TableCell>
                    <TableCell>
                      {inquiry.status === "answered" ? (
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">답변완료</Badge>
                      ) : (
                        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">대기중</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                      {inquiry.createdAt.toLocaleDateString("ko-KR")}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => setDetailTarget(inquiry)}>
                          상세
                        </Button>
                        {inquiry.status !== "answered" && (
                          <Button variant="default" size="sm" onClick={() => openAnswer(inquiry)}>
                            답변
                          </Button>
                        )}
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setDeleteTarget(inquiry)}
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

      {/* Detail Dialog */}
      <Dialog open={!!detailTarget} onOpenChange={() => setDetailTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>문의 상세</DialogTitle>
          </DialogHeader>
          {detailTarget && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">문의 유형</p>
                  <p className="text-sm">{detailTarget.type}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">상태</p>
                  {detailTarget.status === "answered" ? (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">답변완료</Badge>
                  ) : (
                    <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">대기중</Badge>
                  )}
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">이름</p>
                  <p className="text-sm">{detailTarget.name}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">연락처</p>
                  <p className="text-sm">{detailTarget.phone}</p>
                </div>
                {detailTarget.email && (
                  <div className="col-span-2">
                    <p className="text-xs font-medium text-muted-foreground mb-1">이메일</p>
                    <p className="text-sm">{detailTarget.email}</p>
                  </div>
                )}
                <div className="col-span-2">
                  <p className="text-xs font-medium text-muted-foreground mb-1">접수일</p>
                  <p className="text-sm">{detailTarget.createdAt.toLocaleString("ko-KR")}</p>
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">문의 내용</p>
                <div className="rounded-md bg-muted p-3 text-sm whitespace-pre-wrap">
                  {detailTarget.content}
                </div>
              </div>
              {detailTarget.answer && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">
                    답변 ({detailTarget.answeredAt?.toLocaleString("ko-KR")})
                  </p>
                  <div className="rounded-md bg-green-50 border border-green-200 p-3 text-sm whitespace-pre-wrap">
                    {detailTarget.answer}
                  </div>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setDetailTarget(null)}>
              닫기
            </Button>
            {detailTarget && detailTarget.status !== "answered" && (
              <Button onClick={() => { setDetailTarget(null); openAnswer(detailTarget); }}>
                답변하기
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Answer Dialog */}
      <Dialog open={!!answerTarget} onOpenChange={() => setAnswerTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>문의 답변</DialogTitle>
          </DialogHeader>
          {answerTarget && (
            <form onSubmit={handleAnswer} key={answerTarget.id}>
              <div className="space-y-4 py-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">문의 내용</p>
                  <div className="rounded-md bg-muted p-3 text-sm whitespace-pre-wrap">
                    {answerTarget.content}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="answer">답변</Label>
                  <Textarea
                    id="answer"
                    name="answer"
                    required
                    rows={6}
                    placeholder="답변 내용을 입력해주세요"
                    defaultValue={answerTarget.answer ?? ""}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setAnswerTarget(null)}>
                  취소
                </Button>
                <Button type="submit" disabled={isPending}>
                  {isPending ? "저장 중..." : "답변 저장"}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>문의 삭제</DialogTitle>
          </DialogHeader>
          <p className="py-4 text-sm text-muted-foreground">
            {deleteTarget?.name}님의 문의를 삭제하시겠습니까?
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
