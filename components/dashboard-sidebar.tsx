"use client"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Target, Users, MessageSquare, Settings, TrendingUp, Calendar, FileText, Home } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navigation = [
  { name: "Overview", href: "/dashboard", icon: Home },
  { name: "Campaigns", href: "/dashboard/campaigns", icon: Target },
  { name: "Analytics", href: "/dashboard/analytics", icon: TrendingUp },
  { name: "Users", href: "/dashboard/users", icon: Users },
  { name: "Feedback", href: "/feedback", icon: MessageSquare },
  { name: "Reports", href: "/dashboard/reports", icon: FileText },
  { name: "Calendar", href: "/dashboard/calendar", icon: Calendar },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
            <BarChart3 className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          <span className="text-lg font-semibold text-sidebar-foreground">MarketingHub</span>
        </Link>
      </div>

      <nav className="px-3 pb-6">
        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
                {item.name === "Feedback" && (
                  <Badge variant="secondary" className="ml-auto text-xs">
                    3
                  </Badge>
                )}
              </Link>
            )
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-sidebar-border">
          <div className="px-3 mb-3">
            <h3 className="text-xs font-semibold text-sidebar-foreground uppercase tracking-wider">Quick Stats</h3>
          </div>
          <div className="space-y-3 px-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-sidebar-foreground">Active Campaigns</span>
              <span className="font-medium text-sidebar-primary">2</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-sidebar-foreground">Total Users</span>
              <span className="font-medium text-sidebar-primary">1,247</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-sidebar-foreground">This Month</span>
              <span className="font-medium text-green-500">+12.5%</span>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}
