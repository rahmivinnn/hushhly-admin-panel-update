"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Bell, Music, Users, AlertCircle } from "lucide-react"

export function NotificationDropdown() {
  const [notifications] = useState([
    {
      id: 1,
      title: "New meditation uploaded",
      description: "Morning Mindfulness has been uploaded",
      time: "2 min ago",
      icon: Music,
      unread: true,
    },
    {
      id: 2,
      title: "User milestone reached",
      description: "2,800 active users milestone",
      time: "1 hour ago",
      icon: Users,
      unread: true,
    },
    {
      id: 3,
      title: "Storage warning",
      description: "80% storage capacity reached",
      time: "3 hours ago",
      icon: AlertCircle,
      unread: false,
    },
  ])

  const unreadCount = notifications.filter((n) => n.unread).length

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end" forceMount>
        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {notifications.map((notification) => (
          <DropdownMenuItem key={notification.id} className="flex items-start space-x-3 p-3">
            <div className={`p-2 rounded-full ${notification.unread ? "bg-blue-100" : "bg-gray-100"}`}>
              <notification.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium">{notification.title}</p>
              <p className="text-xs text-muted-foreground">{notification.description}</p>
              <p className="text-xs text-muted-foreground">{notification.time}</p>
            </div>
            {notification.unread && <div className="h-2 w-2 bg-blue-600 rounded-full"></div>}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-center">
          <span className="w-full">View all notifications</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
