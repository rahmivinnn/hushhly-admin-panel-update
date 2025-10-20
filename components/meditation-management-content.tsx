"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MediaUploadDialog } from "./media-upload-dialog"
import { AudioPlayer } from "./audio-player"
import { AutoSaveIndicator } from "./auto-save-indicator"
import {
  Search,
  Play,
  Pause,
  Download,
  Trash2,
  Edit,
  List,
  Volume2,
  Clock,
  Users,
  TrendingUp,
  Upload,
  Plus,
  Save,
  CheckCircle,
} from "lucide-react"

interface MediaItem {
  id: string
  name: string
  type: "meditation" | "sleep"
  category: string
  duration: number
  size: number
  uploadDate: string
  status: "pending" | "processing" | "uploading" | "success" | "published" | "saved" | "error"
  waveform?: number[]
  programId?: string
  programDay?: number
  adminShared: boolean
  autoSaved: boolean
  audioUrl?: string
  metadata?: {
    format?: string
    bitrate?: number
    sampleRate?: number
    channels?: number
    encoding?: string
  }
  tags?: string[]
  isPublished: boolean
  publishedAt?: string
  description?: string
  instructor?: string
  difficulty?: "Beginner" | "Intermediate" | "Advanced"
  benefits?: string[]
  playCount: number
  lastPlayed?: string
  averageRating?: number
  ratingCount: number
}

export function MeditationManagementContent() {
  const [meditations, setMeditations] = useState<MediaItem[]>([])
  const [filteredMeditations, setFilteredMeditations] = useState<MediaItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [viewMode, setViewMode] = useState<"list" | "audio">("list")
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [autoSaving, setAutoSaving] = useState<string | null>(null)

  // Fetch meditations from API with localStorage fallback
  const fetchMeditationsFromApi = async () => {
    setIsLoading(true)
    try {
      const res = await fetch("/api/meditations")
      const json = await res.json()
      if (json?.success && Array.isArray(json.meditations)) {
        setMeditations(json.meditations)
        setFilteredMeditations(json.meditations)
        localStorage.setItem("hushhly-meditations", JSON.stringify(json.meditations))
      } else {
        throw new Error("Invalid response")
      }
    } catch (error) {
      const savedMeditations = localStorage.getItem("hushhly-meditations")
      if (savedMeditations) {
        try {
          const parsed = JSON.parse(savedMeditations)
          setMeditations(parsed)
          setFilteredMeditations(parsed)
        } catch {}
      }
    } finally {
      setIsLoading(false)
    }
  }

  // Load meditations on mount
  useEffect(() => {
    fetchMeditationsFromApi()
  }, [])

  // Save meditations to localStorage whenever meditations change
  useEffect(() => {
    if (meditations.length > 0) {
      localStorage.setItem("hushhly-meditations", JSON.stringify(meditations))
    }
  }, [meditations])

  // Filter meditations based on search and filters
  useEffect(() => {
    let filtered = meditations

    if (searchTerm) {
      filtered = filtered.filter(
        (meditation) =>
          meditation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          meditation.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          meditation.instructor?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          meditation.tags?.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
      )
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter((meditation) => meditation.category === selectedCategory)
    }

    if (selectedStatus !== "all") {
      filtered = filtered.filter((meditation) => meditation.status === selectedStatus)
    }

    setFilteredMeditations(filtered)
  }, [meditations, searchTerm, selectedCategory, selectedStatus])

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  const formatDurationMinutes = (seconds: number) => {
    if (!seconds || seconds <= 0) return "0 seconds"
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = Math.floor(seconds % 60)
    if (minutes === 0) {
      return `${remainingSeconds} seconds`
    } else if (remainingSeconds === 0) {
      return `${minutes} minutes`
    } else {
      return `${minutes}m ${remainingSeconds}s`
    }
  }

  const formatFileSize = (bytes: number) => {
    const sizes = ["Bytes", "KB", "MB", "GB"]
    if (bytes === 0) return "0 Bytes"
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round((bytes / Math.pow(1024, i)) * 100) / 100 + " " + sizes[i]
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800"
      case "saved":
        return "bg-blue-100 text-blue-800"
      case "processing":
        return "bg-yellow-100 text-yellow-800"
      case "pending":
        return "bg-gray-100 text-gray-800"
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handlePlay = (id: string) => {
    setCurrentlyPlaying(id)
  }

  const handlePause = () => {
    setCurrentlyPlaying(null)
  }

  // Auto-save function
  const autoSaveMeditation = async (meditation: MediaItem) => {
    setAutoSaving(meditation.id)

    // Simulate auto-save delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setMeditations((prev) => prev.map((m) => (m.id === meditation.id ? { ...m, status: "saved", autoSaved: true } : m)))

    setAutoSaving(null)
  }

  const handleUploadComplete = async (uploadedFiles: any[]) => {
    console.log("Upload completed with files:", uploadedFiles)

    const newMeditations: MediaItem[] = uploadedFiles.map((file) => {
      const detectedDuration = file.duration || 0
      console.log(`Creating meditation for ${file.name} with duration: ${detectedDuration}`)

      return {
        id: `med-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name.replace(/\.[^/.]+$/, ""), // Remove file extension
        type: "meditation",
        category: "Mindfulness", // Default category
        duration: Math.round(detectedDuration),
        size: file.file.size,
        uploadDate: new Date().toISOString(),
        status: "processing",
        waveform: file.waveform,
        adminShared: true,
        autoSaved: false,
        audioUrl: file.audioUrl,
        metadata: {
          format: file.file.type.split("/")[1].toUpperCase(),
          bitrate: 128, // Default bitrate
          sampleRate: 44100,
          channels: 2,
          encoding: "CBR",
        },
        tags: ["uploaded"],
        isPublished: false,
        description: `Uploaded meditation: ${formatDurationMinutes(Math.round(detectedDuration))}`,
        instructor: "Admin",
        difficulty: "Beginner",
        benefits: ["Promotes relaxation"],
        playCount: 0,
        ratingCount: 0,
      }
    })

    console.log("New meditations created:", newMeditations)

    // Add new meditations to the list
    setMeditations((prev) => [...prev, ...newMeditations])

    // Auto-save each uploaded meditation
    for (const meditation of newMeditations) {
      await autoSaveMeditation(meditation)
    }

    setUploadDialogOpen(false)
  }

  const handleDelete = (id: string) => {
    setMeditations((prev) => prev.filter((m) => m.id !== id))
  }

  const handlePublish = (id: string) => {
    setMeditations((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              status: "published",
              isPublished: true,
              publishedAt: new Date().toISOString(),
              playCount: m.playCount + 1, // Increment play count when published
            }
          : m,
      ),
    )
  }

  const categories = Array.from(new Set(meditations.map((m) => m.category)))
  const statuses = Array.from(new Set(meditations.map((m) => m.status)))

  const totalDuration = meditations.reduce((sum, m) => sum + m.duration, 0)
  const totalPlays = meditations.reduce((sum, m) => sum + m.playCount, 0)
  const publishedCount = meditations.filter((m) => m.isPublished).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Meditation Management</h1>
          <p className="text-muted-foreground">Manage your meditation library and audio content</p>
        </div>
        <div className="flex items-center gap-2">
          <AutoSaveIndicator />
          <Button onClick={() => setUploadDialogOpen(true)} className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Upload Meditation
          </Button>
          <Button onClick={handleSeed} variant="outline" className="flex items-center gap-2">
            Seed 1000 EN
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Total Files</p>
                <p className="text-2xl font-bold">{meditations.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Total Duration</p>
                <p className="text-2xl font-bold">
                  {totalDuration > 0 ? (
                    <>
                      {Math.floor(totalDuration / 3600)}h {Math.floor((totalDuration % 3600) / 60)}m
                    </>
                  ) : (
                    "0m"
                  )}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Published</p>
                <p className="text-2xl font-bold">{publishedCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Total Plays</p>
                <p className="text-2xl font-bold">{totalPlays.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search meditations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "audio" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("audio")}
              >
                <Volume2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content */}
      {viewMode === "list" ? (
        <div className="grid gap-4">
          {filteredMeditations.map((meditation) => (
            <Card key={meditation.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold truncate">{meditation.name}</h3>
                      <Badge className={getStatusColor(meditation.status)}>{meditation.status}</Badge>
                      {meditation.isPublished && <Badge variant="secondary">Published</Badge>}
                      {meditation.autoSaved && <Badge variant="outline">Auto-saved</Badge>}
                      {autoSaving === meditation.id && (
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Save className="h-3 w-3 animate-spin" />
                          Saving...
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm text-muted-foreground">
                      <div>Category: {meditation.category}</div>
                      <div>Size: {formatFileSize(meditation.size)}</div>
                      <div>Plays: {meditation.playCount.toLocaleString()}</div>
                    </div>

                    {meditation.instructor && (
                      <div className="text-sm text-muted-foreground mt-1">Instructor: {meditation.instructor}</div>
                    )}

                    {meditation.tags && meditation.tags.length > 0 && (
                      <div className="flex gap-1 mt-2">
                        {meditation.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {meditation.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{meditation.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => (currentlyPlaying === meditation.id ? handlePause() : handlePlay(meditation.id))}
                    >
                      {currentlyPlaying === meditation.id ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                      Preview
                    </Button>

                    {!meditation.isPublished && (
                      <Button variant="outline" size="sm" onClick={() => handlePublish(meditation.id)}>
                        <CheckCircle className="h-4 w-4" />
                        Publish
                      </Button>
                    )}

                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>

                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>

                    <Button variant="outline" size="sm" onClick={() => handleDelete(meditation.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {currentlyPlaying === meditation.id && meditation.audioUrl && (
                  <div className="mt-4">
                    <AudioPlayer
                      src={meditation.audioUrl}
                      title={meditation.name}
                      duration={meditation.duration}
                      waveform={meditation.waveform}
                      onPause={handlePause}
                      compact
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredMeditations.map((meditation) => (
            <Card key={meditation.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {meditation.name}
                      <Badge className={getStatusColor(meditation.status)}>{meditation.status}</Badge>
                      {autoSaving === meditation.id && (
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Save className="h-3 w-3 animate-spin" />
                          Saving...
                        </Badge>
                      )}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {meditation.category} • {meditation.instructor} • {formatDurationMinutes(meditation.duration)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {!meditation.isPublished && (
                      <Button variant="outline" size="sm" onClick={() => handlePublish(meditation.id)}>
                        <CheckCircle className="h-4 w-4" />
                        Publish
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {meditation.audioUrl && (
                  <AudioPlayer
                    src={meditation.audioUrl}
                    title={meditation.name}
                    duration={meditation.duration}
                    waveform={meditation.waveform}
                    onPlay={() => handlePlay(meditation.id)}
                    onPause={handlePause}
                  />
                )}

                {meditation.description && (
                  <p className="text-sm text-muted-foreground mt-4">{meditation.description}</p>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-sm">
                  <div>
                    <span className="font-medium">Plays:</span> {meditation.playCount.toLocaleString()}
                  </div>
                  <div>
                    <span className="font-medium">Rating:</span>{" "}
                    {meditation.averageRating ? `${meditation.averageRating}/5` : "N/A"}
                  </div>
                  <div>
                    <span className="font-medium">Size:</span> {formatFileSize(meditation.size)}
                  </div>
                  <div>
                    <span className="font-medium">Difficulty:</span> {meditation.difficulty || "N/A"}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {filteredMeditations.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Volume2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No meditations found</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm || selectedCategory !== "all" || selectedStatus !== "all"
                ? "Try adjusting your search or filters"
                : "Upload your first meditation to get started"}
            </p>
            <Button onClick={() => setUploadDialogOpen(true)} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Upload First Meditation
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Upload Dialog */}
      <MediaUploadDialog
        open={uploadDialogOpen}
        onOpenChange={setUploadDialogOpen}
        onUploadComplete={handleUploadComplete}
      />
    </div>
  )

  // Add seed action to generate 1000 English meditations
  const handleSeed = async () => {
    setIsLoading(true)
    try {
      const res = await fetch("/api/meditations/seed", { method: "POST" })
      await res.json()
      await fetchMeditationsFromApi()
    } catch (error) {
      console.error("Seed failed:", error)
    } finally {
      setIsLoading(false)
    }
  }
}
