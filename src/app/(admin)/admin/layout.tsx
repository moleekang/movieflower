import { auth } from "@/auth"
import { redirect } from "next/navigation"
import AdminSidebar from "./_components/AdminSidebar"
import MobileSidebar from "./_components/MobileSidebar"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  // Not logged in → redirect to admin login
  if (!session?.user) {
    redirect("/admin-login")
  }

  // Not admin role → redirect to home
  if (session.user.role !== "admin") {
    redirect("/")
  }

  return (
    <div className="admin-root flex h-screen">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <AdminSidebar />
      </div>

      {/* Mobile sidebar */}
      <MobileSidebar />

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-muted/30">
        <div className="p-6 lg:p-8">{children}</div>
      </main>
    </div>
  )
}
