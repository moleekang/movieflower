"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import {
  getCategories,
  updateCategory,
} from "@/app/actions/category"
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

type Category = Awaited<ReturnType<typeof getCategories>>[number]

export default function CategoriesClient({
  initialCategories,
}: {
  initialCategories: Category[]
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [categories, setCategories] = useState(initialCategories)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [error, setError] = useState("")
  const [imageMode, setImageMode] = useState<"url" | "file">("url")
  const [imageUrl, setImageUrl] = useState("")
  const [uploading, setUploading] = useState(false)

  function openEdit(cat: Category) {
    setEditingCategory(cat)
    setImageUrl(cat.image ?? "")
    setImageMode(cat.image ? "url" : "url")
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
        if (editingCategory) {
          await updateCategory(editingCategory.id, formData)
        }
        setDialogOpen(false)
        const updated = await getCategories()
        setCategories(updated)
        router.refresh()
      } catch (err) {
        setError(err instanceof Error ? err.message : "오류가 발생했습니다.")
      }
    })
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">카테고리 관리</h1>
      </div>

      {error && (
        <div className="mb-4 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>카테고리 목록</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>슬러그</TableHead>
                <TableHead>설명</TableHead>
                <TableHead className="text-center">상품 수</TableHead>
                <TableHead>생성일</TableHead>
                <TableHead className="text-right">관리</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground">
                    등록된 카테고리가 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                categories.map((cat) => (
                  <TableRow key={cat.id}>
                    <TableCell className="font-medium">{cat.name}</TableCell>
                    <TableCell className="font-mono text-sm">{cat.slug}</TableCell>
                    <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                      {cat.description ?? "-"}
                    </TableCell>
                    <TableCell className="text-center">{cat._count.products}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {cat.createdAt.toLocaleDateString("ko-KR")}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" onClick={() => openEdit(cat)}>
                        수정
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>카테고리 수정</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} key={editingCategory?.id ?? "new"}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">이름</Label>
                <Input
                  id="name"
                  name="name"
                  required
                  defaultValue={editingCategory?.name ?? ""}
                  placeholder="예: 근조화환"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">슬러그</Label>
                <Input
                  id="slug"
                  name="slug"
                  required
                  defaultValue={editingCategory?.slug ?? ""}
                  placeholder="예: condolence"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">설명</Label>
                <Textarea
                  id="description"
                  name="description"
                  defaultValue={editingCategory?.description ?? ""}
                  placeholder="카테고리 설명"
                  rows={3}
                />
              </div>

              {/* Image: URL or File upload */}
              <div className="space-y-2">
                <Label>이미지</Label>
                <div className="flex gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => setImageMode("url")}
                    className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                      imageMode === "url"
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-foreground border-input hover:bg-accent"
                    }`}
                  >
                    URL 입력
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageMode("file")}
                    className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                      imageMode === "file"
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-foreground border-input hover:bg-accent"
                    }`}
                  >
                    파일 업로드
                  </button>
                </div>

                {imageMode === "url" ? (
                  <Input
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="이미지 URL (선택)"
                  />
                ) : (
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-accent transition-colors">
                    {uploading ? "업로드 중..." : "이미지 선택"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                      disabled={uploading}
                    />
                  </label>
                )}

                {imageUrl && (
                  <div className="relative mt-2">
                    <Image
                      src={imageUrl}
                      alt="카테고리 이미지"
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
                      삭제
                    </Button>
                  </div>
                )}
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
    </div>
  )
}
