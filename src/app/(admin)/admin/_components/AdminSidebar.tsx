"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const MENU_ITEMS = [
  { label: "대시보드", href: "/admin", icon: "📊" },
  { label: "상품관리", href: "/admin/products", icon: "🌸" },
  { label: "카테고리관리", href: "/admin/categories", icon: "📁" },
  { label: "주문관리", href: "/admin/orders", icon: "📦" },
  { label: "회원관리", href: "/admin/members", icon: "👥" },
  { label: "공지관리", href: "/admin/notices", icon: "📢" },
  { label: "이벤트관리", href: "/admin/events", icon: "🎉" },
  { label: "리뷰관리", href: "/admin/reviews", icon: "⭐" },
  { label: "1:1 문의", href: "/admin/inquiries", icon: "💬" },
  { label: "계정관리", href: "/admin/accounts", icon: "🔑" },
] as const

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-full w-64 flex-col border-r bg-background">
      {/* Logo */}
      <div className="border-b px-4 py-4">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="text-lg font-bold">무비플라워</span>
          <span className="rounded bg-primary px-1.5 py-0.5 text-xs font-medium text-primary-foreground">
            Admin
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {MENU_ITEMS.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href)

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <span className="text-base">{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t px-3 py-4">
        <Separator className="mb-3" />
        <div className="flex flex-col gap-2">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            🏠 스토어로 이동
          </Link>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-2 text-muted-foreground"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            🚪 로그아웃
          </Button>
        </div>
      </div>
    </aside>
  )
}
