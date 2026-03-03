import Link from "next/link"
import { getMembers } from "@/app/actions/member"
import { Badge } from "@/components/ui/badge"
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

export default async function MembersPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string; q?: string; page?: string }>
}) {
  const params = await searchParams
  const role = params.role ?? ""
  const search = params.q ?? ""
  const page = parseInt(params.page ?? "1", 10)

  const result = await getMembers({
    role: role || undefined,
    search: search || undefined,
    page,
    perPage: 20,
  })

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">회원 관리</h1>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <form method="GET" className="flex flex-wrap gap-4">
            <select
              name="role"
              defaultValue={role}
              className="rounded-md border bg-background px-3 py-2 text-sm"
            >
              <option value="">전체</option>
              <option value="user">일반 회원</option>
              <option value="admin">관리자</option>
            </select>
            <input
              name="q"
              type="text"
              defaultValue={search}
              placeholder="이름 또는 이메일"
              className="rounded-md border bg-background px-3 py-2 text-sm"
            />
            <Button type="submit" variant="secondary" size="sm">
              검색
            </Button>
            {(role || search) && (
              <Link href="/admin/members">
                <Button type="button" variant="ghost" size="sm">
                  초기화
                </Button>
              </Link>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Members Table */}
      <Card>
        <CardHeader>
          <CardTitle>회원 목록 ({result.total}명)</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>이메일</TableHead>
                <TableHead>가입경로</TableHead>
                <TableHead>역할</TableHead>
                <TableHead className="text-center">주문 수</TableHead>
                <TableHead>가입일</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {result.members.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground">
                    회원이 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                result.members.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell>
                      <Link
                        href={`/admin/members/${member.id}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {member.name ?? "-"}
                      </Link>
                    </TableCell>
                    <TableCell className="text-sm">{member.email}</TableCell>
                    <TableCell className="text-sm">
                      {member.accounts[0]?.provider ?? "credentials"}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={member.role === "admin" ? "default" : "secondary"}
                      >
                        {member.role === "admin" ? "관리자" : "일반"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {member._count.orders}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {member.createdAt.toLocaleDateString("ko-KR")}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          {result.totalPages > 1 && (
            <div className="mt-4 flex items-center justify-center gap-2">
              {page > 1 && (
                <Link
                  href={`/admin/members?role=${role}&q=${search}&page=${page - 1}`}
                >
                  <Button variant="outline" size="sm">
                    이전
                  </Button>
                </Link>
              )}
              <span className="text-sm text-muted-foreground">
                {page} / {result.totalPages}
              </span>
              {page < result.totalPages && (
                <Link
                  href={`/admin/members?role=${role}&q=${search}&page=${page + 1}`}
                >
                  <Button variant="outline" size="sm">
                    다음
                  </Button>
                </Link>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
