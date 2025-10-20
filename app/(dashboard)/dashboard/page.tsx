"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { StatCard } from "@/components/stat-card"
import { Users, FileAudio, Play, Clock, TrendingUp, Calendar } from "lucide-react"

interface MediaItem {
  id: string
  name: string
  duration: number
  playCount: number
  isPublished: boolean
  uploadDate: string
  status: string
}

export default function DashboardPage() {
  const [meditations, setMeditations] = useState<MediaItem[]>([])
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalMeditations: 0,
    totalPlays: 0,
    totalDuration: 0,
  })

  // Fetch meditations from API with localStorage fallback and compute stats
  const fetchMeditationsFromApi = async () => {
    try {
      const res = await fetch("/api/meditations")
      const json = await res.json()
      if (json?.success && Array.isArray(json.meditations)) {
        const data = json.meditations as MediaItem[]
        setMeditations(data)
        const totalDuration = data.reduce((sum: number, m: MediaItem) => sum + (m.duration || 0), 0)
        const totalPlays = data.reduce((sum: number, m: MediaItem) => sum + (m.playCount || 0), 0)
        setStats({
          totalUsers: 0,
          totalMeditations: data.length,
          totalPlays,
          totalDuration,
        })
        localStorage.setItem("hushhly-meditations", JSON.stringify(data))
      } else {
        throw new Error("Invalid response")
      }
    } catch (error) {
      const savedMeditations = localStorage.getItem("hushhly-meditations")
      if (savedMeditations) {
        try {
          const parsed = JSON.parse(savedMeditations) as MediaItem[]
          setMeditations(parsed)
          const totalDuration = parsed.reduce((sum: number, m: MediaItem) => sum + (m.duration || 0), 0)
          const totalPlays = parsed.reduce((sum: number, m: MediaItem) => sum + (m.playCount || 0), 0)
          setStats({
            totalUsers: 0,
            totalMeditations: parsed.length,
            totalPlays,
            totalDuration,
          })
        } catch {}
      }
    }
  }

  // Load meditations on mount via API
  useEffect(() => {
    fetchMeditationsFromApi()
  }, [])

  const formatDuration = (seconds: number) => {
    if (seconds === 0) return "0m"
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    if (hours > 0) {
      return `${hours}h ${minutes}m`
    }
    return `${minutes}m`
  }

  const recentMeditations = meditations
    .sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime())
    .slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your meditation admin panel. Monitor your content and user engagement.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString()}
          change="+0% from last month"
          icon={Users}
          trend="up"
        />
        <StatCard
          title="Meditation Files"
          value={stats.totalMeditations.toString()}
          change={`${stats.totalMeditations} uploaded this week`}
          icon={FileAudio}
          trend="up"
        />
        <StatCard
          title="Total Plays"
          value={stats.totalPlays.toLocaleString()}
          change="+0% from last week"
          icon={Play}
          trend="up"
        />
        <StatCard
          title="Total Duration"
          value={formatDuration(stats.totalDuration)}
          change="Across all meditations"
          icon={Clock}
          trend="neutral"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Meditations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileAudio className="h-5 w-5" />
              Recent Meditations
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentMeditations.length > 0 ? (
              <div className="space-y-4">
                {recentMeditations.map((meditation) => (
                  <div key={meditation.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{meditation.name}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{formatDuration(meditation.duration)}</span>
                        <Play className="h-3 w-3" />
                        <span>{meditation.playCount} plays</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={meditation.isPublished ? "default" : "secondary"}>
                        {meditation.isPublished ? "Published" : meditation.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileAudio className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No meditations uploaded yet</p>
                <p className="text-sm text-muted-foreground">Upload your first meditation to get started</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <FileAudio className="h-4 w-4 mr-2" />
                Upload New Meditation
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Users className="h-4 w-4 mr-2" />
                View User Analytics
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                Check Performance
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Content
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Performance Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          {stats.totalMeditations > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.totalMeditations}</div>
                <div className="text-sm text-muted-foreground">Total Meditations</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{formatDuration(stats.totalDuration)}</div>
                <div className="text-sm text-muted-foreground">Content Duration</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{stats.totalPlays}</div>
                <div className="text-sm text-muted-foreground">Total Plays</div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No performance data available</p>
              <p className="text-sm text-muted-foreground">Upload meditations to see performance metrics</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
