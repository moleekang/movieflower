import Link from "next/link"
import { prisma } from "@/lib/prisma"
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
import ProductActions from "./_components/ProductActions"

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>
}) {
  const params = await searchParams
  const categoryFilter = params.category
  const searchQuery = params.q

  const where: Record<string, unknown> = {}
  if (categoryFilter) {
    where.categoryId = categoryFilter
  }
  if (searchQuery) {
    where.name = { contains: searchQuery }
  }

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        images: { orderBy: { order: "asc" }, take: 1 },
        category: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ])

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">상품 관리</h1>
        <Link href="/admin/products/new">
          <Button>새 상품 등록</Button>
        </Link>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <form method="GET" className="flex flex-wrap gap-4">
            <select
              name="category"
              defaultValue={categoryFilter ?? ""}
              className="rounded-md border bg-background px-3 py-2 text-sm"
            >
              <option value="">전체 카테고리</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <input
              name="q"
              type="text"
              defaultValue={searchQuery ?? ""}
              placeholder="상품명 검색"
              className="rounded-md border bg-background px-3 py-2 text-sm"
            />
            <Button type="submit" variant="secondary" size="sm">
              검색
            </Button>
            {(categoryFilter || searchQuery) && (
              <Link href="/admin/products">
                <Button type="button" variant="ghost" size="sm">
                  초기화
                </Button>
              </Link>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>상품 목록 ({products.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">이미지</TableHead>
                <TableHead>상품명</TableHead>
                <TableHead>카테고리</TableHead>
                <TableHead className="text-right">가격</TableHead>
                <TableHead>뱃지</TableHead>
                <TableHead>생성일</TableHead>
                <TableHead className="text-right">관리</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground">
                    등록된 상품이 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      {product.images[0] ? (
                        <img
                          src={product.images[0].url}
                          alt={product.name}
                          className="h-10 w-10 rounded object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded bg-muted text-xs text-muted-foreground">
                          없음
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {product.category.name}
                    </TableCell>
                    <TableCell className="text-right">
                      {product.price.toLocaleString()}원
                      {product.originalPrice && (
                        <span className="ml-1 text-xs text-muted-foreground line-through">
                          {product.originalPrice.toLocaleString()}원
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      {product.badge && (
                        <Badge variant="secondary">{product.badge}</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {product.createdAt.toLocaleDateString("ko-KR")}
                    </TableCell>
                    <TableCell className="text-right">
                      <ProductActions productId={product.id} productName={product.name} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
