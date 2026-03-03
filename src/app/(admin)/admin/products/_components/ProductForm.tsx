"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { createProduct, updateProduct } from "@/app/actions/product"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface Category {
  id: string
  name: string
}

interface ProductImage {
  id: string
  url: string
  order: number
}

interface ProductData {
  id: string
  name: string
  description: string | null
  price: number
  originalPrice: number | null
  badge: string | null
  badgeColor: string | null
  ribbonText: string | null
  categoryId: string
  images: ProductImage[]
}

const BADGE_COLORS = [
  { value: "bg-rose-500", label: "Rose" },
  { value: "bg-amber-500", label: "Gold" },
  { value: "bg-green-500", label: "Green" },
  { value: "bg-blue-500", label: "Blue" },
  { value: "bg-purple-500", label: "Purple" },
]

export default function ProductForm({
  categories,
  product,
}: {
  categories: Category[]
  product?: ProductData
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [imageUrls, setImageUrls] = useState<string[]>(
    product?.images.map((img) => img.url) ?? []
  )
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)
    try {
      for (const file of Array.from(files)) {
        const uploadForm = new FormData()
        uploadForm.append("file", file)

        const res = await fetch("/api/upload", {
          method: "POST",
          body: uploadForm,
        })

        if (!res.ok) {
          throw new Error("이미지 업로드에 실패했습니다.")
        }

        const data = await res.json()
        setImageUrls((prev) => [...prev, data.url])
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "업로드 오류")
    } finally {
      setUploading(false)
      e.target.value = ""
    }
  }

  function removeImage(index: number) {
    setImageUrls((prev) => prev.filter((_, i) => i !== index))
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")

    const form = e.currentTarget
    const formData = new FormData(form)

    // Remove default imageUrls and add current state
    formData.delete("imageUrls")
    for (const url of imageUrls) {
      formData.append("imageUrls", url)
    }

    startTransition(async () => {
      try {
        if (product) {
          await updateProduct(product.id, formData)
        } else {
          await createProduct(formData)
        }
        router.push("/admin/products")
        router.refresh()
      } catch (err) {
        setError(err instanceof Error ? err.message : "저장 중 오류가 발생했습니다.")
      }
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div className="mb-4 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle>기본 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">상품명 *</Label>
              <Input
                id="name"
                name="name"
                required
                defaultValue={product?.name ?? ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">설명</Label>
              <Textarea
                id="description"
                name="description"
                defaultValue={product?.description ?? ""}
                rows={4}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">가격 (원) *</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  required
                  min={0}
                  defaultValue={product?.price ?? ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="originalPrice">원래 가격 (원)</Label>
                <Input
                  id="originalPrice"
                  name="originalPrice"
                  type="number"
                  min={0}
                  defaultValue={product?.originalPrice ?? ""}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="categoryId">카테고리 *</Label>
              <select
                id="categoryId"
                name="categoryId"
                required
                defaultValue={product?.categoryId ?? ""}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              >
                <option value="">카테고리 선택</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Badge & Ribbon */}
        <Card>
          <CardHeader>
            <CardTitle>뱃지 & 리본</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="badge">뱃지 텍스트</Label>
              <Input
                id="badge"
                name="badge"
                defaultValue={product?.badge ?? ""}
                placeholder="예: BEST, NEW, HOT"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="badgeColor">뱃지 색상</Label>
              <select
                id="badgeColor"
                name="badgeColor"
                defaultValue={product?.badgeColor ?? ""}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              >
                <option value="">색상 선택 (선택)</option>
                {BADGE_COLORS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ribbonText">리본 문구</Label>
              <Input
                id="ribbonText"
                name="ribbonText"
                defaultValue={product?.ribbonText ?? ""}
                placeholder="예: 가장 인기있는 상품"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Images */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>상품 이미지</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-wrap gap-4">
            {imageUrls.map((url, index) => (
              <div key={url} className="group relative">
                <img
                  src={url}
                  alt={`상품 이미지 ${index + 1}`}
                  className="h-24 w-24 rounded-md border object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs text-destructive-foreground opacity-0 transition-opacity group-hover:opacity-100"
                >
                  ×
                </button>
                <span className="absolute bottom-0 left-0 rounded-br-md rounded-tl-md bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
                  {index + 1}
                </span>
              </div>
            ))}
          </div>
          <div>
            <Label htmlFor="imageUpload" className="cursor-pointer">
              <div className="inline-flex items-center gap-2 rounded-md border border-dashed px-4 py-2 text-sm text-muted-foreground hover:bg-muted">
                {uploading ? "업로드 중..." : "이미지 추가"}
              </div>
            </Label>
            <input
              id="imageUpload"
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              disabled={uploading}
              className="hidden"
            />
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <div className="mt-6 flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/products")}
        >
          취소
        </Button>
        <Button type="submit" disabled={isPending || uploading}>
          {isPending ? "저장 중..." : product ? "수정" : "등록"}
        </Button>
      </div>
    </form>
  )
}
