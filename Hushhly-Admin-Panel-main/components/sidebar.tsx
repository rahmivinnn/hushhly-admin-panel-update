"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Logo } from "@/components/logo"
import {
  LayoutDashboard,
  Music,
  Users,
  Settings,
  BarChart3,
  Bell,
  CreditCard,
  Palette,
  Key,
  ChevronLeft,
  ChevronRight,
  Headphones,
} from "lucide-react"

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Meditation Management",
    href: "/meditation-management",
    icon: Music,
  },
  {
    name: "Sleep Stories",
    href: "/sleep-stories",
    icon: Headphones,
  },
  {
    name: "User Analytics",
    href: "/user-analytics",
    icon: BarChart3,
  },
  {
    name: "User Retention",
    href: "/user-retention",
    icon: Users,
  },
  {
    name: "Program Analytics",
    href: "/program-analytics",
    icon: BarChart3,
  },
  {
    name: "Subscription Management",
    href: "/subscription-management",
    icon: CreditCard,
  },
  {
    name: "Notifications",
    href: "/notifications",
    icon: Bell,
  },
  {
    name: "Customer Support",
    href: "/customer-support",
    icon: Users,
  },
  {
    name: "Theme Management",
    href: "/theme-management",
    icon: Palette,
  },
  {
    name: "API Tokens",
    href: "/api-tokens",
    icon: Key,
  },
  {
    name: "Financial Management",
    href: "/financial-management",
    icon: CreditCard,
  },
  {
    name: "Admin Settings",
    href: "/admin-settings",
    icon: Settings,
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div
      className={cn(
        "flex flex-col bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex items-center justify-between p-4">
        {!collapsed && <Logo />}
        <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)} className="h-8 w-8">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <ScrollArea className="flex-1 px-3">
        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  isActive
                    ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white",
                  collapsed && "justify-center",
                )}
                title={collapsed ? item.name : undefined}
              >
                <item.icon className={cn("h-5 w-5", !collapsed && "mr-3")} />
                {!collapsed && item.name}
              </Link>
            )
          })}
        </nav>
      </ScrollArea>
    </div>
  )
}
