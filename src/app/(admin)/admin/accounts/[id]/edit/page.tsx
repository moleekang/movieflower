import { notFound } from "next/navigation"
import { getAdminAccount } from "@/app/actions/admin-account"
import AdminAccountEditForm from "./_components/AdminAccountEditForm"

export default async function EditAdminAccountPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const account = await getAdminAccount(id)

  if (!account) {
    notFound()
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">관리자 계정 수정</h1>
      <AdminAccountEditForm account={account} />
    </div>
  )
}
