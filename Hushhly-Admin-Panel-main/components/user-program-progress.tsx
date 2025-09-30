"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CheckCircle, Clock, AlertCircle } from "lucide-react"

interface UserProgramProgressProps {
  userId?: string
  programId?: string
}

// Mock data for user progress
const mockUserProgress = [
  {
    id: 1,
    name: "Alex Johnson",
    email: "alex@example.com",
    avatar: "/placeholder.svg?height=40&width=40",
    programName: "Mindfulness Basics",
    progress: 71,
    daysCompleted: 5,
    totalDays: 7,
    lastActive: "2 hours ago",
    status: "active",
  },
  {
    id: 2,
    name: "Jamie Smith",
    email: "jamie@example.com",
    avatar: "/placeholder.svg?height=40&width=40",
    programName: "Stress Relief",
    progress: 100,
    daysCompleted: 7,
    totalDays: 7,
    lastActive: "1 day ago",
    status: "completed",
  },
  {
    id: 3,
    name: "Taylor Wilson",
    email: "taylor@example.com",
    avatar: "/placeholder.svg?height=40&width=40",
    programName: "Deep Sleep",
    progress: 43,
    daysCompleted: 3,
    totalDays: 7,
    lastActive: "5 days ago",
    status: "stalled",
  },
  {
    id: 4,
    name: "Morgan Lee",
    email: "morgan@example.com",
    avatar: "/placeholder.svg?height=40&width=40",
    programName: "Anxiety Management",
    progress: 14,
    daysCompleted: 1,
    totalDays: 7,
    lastActive: "3 hours ago",
    status: "active",
  },
  {
    id: 5,
    name: "Casey Brown",
    email: "casey@example.com",
    avatar: "/placeholder.svg?height=40&width=40",
    programName: "Morning Meditation",
    progress: 0,
    daysCompleted: 0,
    totalDays: 7,
    lastActive: "Just started",
    status: "new",
  },
]

export function UserProgramProgress({ userId, programId }: UserProgramProgressProps) {
  const [filter, setFilter] = useState("all")

  // Filter users based on status
  const filteredUsers = userId
    ? mockUserProgress.filter((user) => user.id.toString() === userId)
    : programId
      ? mockUserProgress.filter((user) => user.programName === programId)
      : filter === "all"
        ? mockUserProgress
        : mockUserProgress.filter((user) => user.status === filter)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
          All Users
        </Button>
        <Button variant={filter === "active" ? "default" : "outline"} size="sm" onClick={() => setFilter("active")}>
          Active
        </Button>
        <Button
          variant={filter === "completed" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("completed")}
        >
          Completed
        </Button>
        <Button variant={filter === "stalled" ? "default" : "outline"} size="sm" onClick={() => setFilter("stalled")}>
          Stalled
        </Button>
        <Button variant={filter === "new" ? "default" : "outline"} size="sm" onClick={() => setFilter("new")}>
          New
        </Button>
      </div>

      <div className="space-y-4">
        {filteredUsers.map((user) => (
          <Card key={user.id}>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h4 className="font-medium truncate">{user.name}</h4>
                      <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {user.status === "active" && (
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                          <Clock className="mr-1 h-3 w-3" /> Active
                        </Badge>
                      )}
                      {user.status === "completed" && (
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                          <CheckCircle className="mr-1 h-3 w-3" /> Completed
                        </Badge>
                      )}
                      {user.status === "stalled" && (
                        <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                          <AlertCircle className="mr-1 h-3 w-3" /> Stalled
                        </Badge>
                      )}
                      {user.status === "new" && (
                        <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                          New
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="mt-2">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-1">
                      <p className="text-sm">{user.programName}</p>
                      <p className="text-sm font-medium">
                        {user.daysCompleted} of {user.totalDays} days completed
                      </p>
                    </div>
                    <Progress value={user.progress} className="h-2" />
                  </div>

                  <div className="flex justify-between mt-2">
                    <p className="text-xs text-muted-foreground">Last active: {user.lastActive}</p>
                    <p className="text-xs font-medium">{user.progress}%</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
