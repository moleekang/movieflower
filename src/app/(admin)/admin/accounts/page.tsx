import Link from "next/link"
import { getAdminAccounts } from "@/app/actions/admin-account"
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
import AccountDeleteButton from "./_components/AccountDeleteButton"

export default async function AdminAccountsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>
}) {
  const params = await searchParams
  const search = params.q ?? ""
  const page = parseInt(params.page ?? "1", 10)

  const result = await getAdminAccounts({
    search: search || undefined,
    page,
    perPage: 20,
  })

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">관리자 계정</h1>
        <Link href="/admin/accounts/new">
          <Button>+ 계정 추가</Button>
        </Link>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <form method="GET" className="flex flex-wrap gap-4">
            <input
              name="q"
              type="text"
              defaultValue={search}
              placeholder="이름 또는 아이디"
              className="rounded-md border bg-background px-3 py-2 text-sm"
            />
            <Button type="submit" variant="secondary" size="sm">
              검색
            </Button>
            {search && (
              <Link href="/admin/accounts">
                <Button type="button" variant="ghost" size="sm">
                  초기화
                </Button>
              </Link>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Accounts Table */}
      <Card>
        <CardHeader>
          <CardTitle>관리자 목록 ({result.total}명)</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>아이디</TableHead>
                <TableHead>생성일</TableHead>
                <TableHead className="text-right">관리</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {result.admins.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground">
                    관리자 계정이 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                result.admins.map((admin) => (
                  <TableRow key={admin.id}>
                    <TableCell className="font-medium">
                      {admin.name ?? "-"}
                    </TableCell>
                    <TableCell className="text-sm">{admin.loginId ?? "-"}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {admin.createdAt.toLocaleDateString("ko-KR")}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/accounts/${admin.id}/edit`}>
                          <Button variant="outline" size="sm">
                            수정
                          </Button>
                        </Link>
                        <AccountDeleteButton accountId={admin.id} accountName={admin.name ?? admin.loginId ?? "-"} />
                      </div>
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
                <Link href={`/admin/accounts?q=${search}&page=${page - 1}`}>
                  <Button variant="outline" size="sm">이전</Button>
                </Link>
              )}
              <span className="text-sm text-muted-foreground">
                {page} / {result.totalPages}
              </span>
              {page < result.totalPages && (
                <Link href={`/admin/accounts?q=${search}&page=${page + 1}`}>
                  <Button variant="outline" size="sm">다음</Button>
                </Link>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
