"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"
import { Check, Clock, FileAudio, Headphones, Play, Pause, Trash, Upload } from "lucide-react"
import { formatDate } from "@/lib/utils"

// Update the MediaItem type to include program information
export type MediaItem = {
  id: string
  name: string
  type: "meditation" | "sleep"
  category?: string
  duration: number
  size: number
  uploadDate: Date
  status: "processing" | "ready" | "published" | "failed"
  audioUrl?: string
  waveform?: number[]
  programId?: string
  programDay?: number
  programName?: string
}

interface MediaPreviewProps {
  items: MediaItem[]
  onPublish: (id: string) => void
  onDelete: (id: string) => void
}

export function MediaPreview({ items, onPublish, onDelete }: MediaPreviewProps) {
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null)
  const [showPublishNotification, setShowPublishNotification] = useState(false)
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null)
  const { toast } = useToast()

  const handlePlay = (id: string) => {
    if (currentlyPlaying === id) {
      setCurrentlyPlaying(null)
    } else {
      setCurrentlyPlaying(id)
    }
  }

  const handlePublish = (item: MediaItem) => {
    setSelectedItem(item)
    setShowPublishNotification(true)
    onPublish(item.id)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " bytes"
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB"
    else return (bytes / 1048576).toFixed(1) + " MB"
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Uploaded Media</CardTitle>
          <CardDescription>Manage and publish your uploaded audio files</CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-32 text-center">
                  <FileAudio className="h-10 w-10 text-muted-foreground mb-2" />
                  <p className="text-muted-foreground">No media files uploaded yet</p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="border rounded-lg p-4 transition-all duration-300 hover:shadow-sm hover:border-blue-200 animate-in fade-in-50 duration-300"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-100 p-2 rounded-full">
                          {item.type === "meditation" ? (
                            <Headphones className="h-5 w-5 text-blue-500" />
                          ) : (
                            <FileAudio className="h-5 w-5 text-purple-500" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium">{item.name}</h3>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{item.duration} min</span>
                            <span>•</span>
                            <span>{formatFileSize(item.size)}</span>
                            <span>•</span>
                            <span>{formatDate(item.uploadDate)}</span>
                          </div>
                          {item.programId && (
                            <div className="mt-1">
                              <Badge variant="outline" className="bg-purple-50 text-purple-700 text-xs">
                                Program: {item.programName || "7-Day Program"} • Day {item.programDay}
                              </Badge>
                            </div>
                          )}
                        </div>
                      </div>
                      <div>
                        {item.status === "processing" && (
                          <Badge variant="outline" className="bg-yellow-50 text-yellow-700">
                            Processing
                          </Badge>
                        )}
                        {item.status === "ready" && (
                          <Badge variant="outline" className="bg-blue-50 text-blue-700">
                            Ready
                          </Badge>
                        )}
                        {item.status === "published" && (
                          <Badge variant="outline" className="bg-green-50 text-green-700">
                            Published
                          </Badge>
                        )}
                        {item.status === "failed" && <Badge variant="destructive">Failed</Badge>}
                      </div>
                    </div>

                    {/* Waveform visualization */}
                    <div className="h-12 mb-3 bg-slate-50 rounded-md p-2 flex items-center">
                      {item.waveform ? (
                        <div className="flex items-center justify-between w-full h-full">
                          {item.waveform.map((value, index) => (
                            <div
                              key={index}
                              className="w-1 bg-blue-500 rounded-full mx-0.5 transition-all duration-300"
                              style={{
                                height: `${value}%`,
                                opacity: currentlyPlaying === item.id ? 0.8 : 0.5,
                              }}
                            ></div>
                          ))}
                        </div>
                      ) : (
                        <div className="w-full flex items-center justify-center">
                          <span className="text-xs text-muted-foreground">Waveform not available</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex items-center gap-1"
                        onClick={() => handlePlay(item.id)}
                      >
                        {currentlyPlaying === item.id ? (
                          <>
                            <Pause className="h-4 w-4" /> Pause
                          </>
                        ) : (
                          <>
                            <Play className="h-4 w-4" /> Play
                          </>
                        )}
                      </Button>
                      <div className="flex items-center gap-2">
                        {item.status !== "published" && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="bg-green-50 text-green-700 hover:bg-green-100 hover:text-green-800"
                            onClick={() => handlePublish(item)}
                          >
                            <Upload className="h-4 w-4 mr-1" /> Push to App
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-500 hover:bg-red-50 hover:text-red-600"
                          onClick={() => onDelete(item.id)}
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="flex justify-between">
          <div className="text-sm text-muted-foreground">
            {items.length} media file{items.length !== 1 ? "s" : ""} •{" "}
            {items.filter((i) => i.status === "published").length} published
          </div>
          <Button variant="outline" size="sm">
            Refresh
          </Button>
        </CardFooter>
      </Card>

      <AlertDialog open={showPublishNotification} onOpenChange={setShowPublishNotification}>
        <AlertDialogContent className="animate-in fade-in zoom-in-95 duration-300">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center">
              <Check className="mr-2 h-5 w-5 text-green-500" />
              Media Published Successfully
            </AlertDialogTitle>
            <AlertDialogDescription>
              Your media "{selectedItem?.name}" has been published to the app and will be available to users within 24
              hours. Our content team will review the media to ensure it meets our quality standards.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4">
            <div className="rounded-lg border p-4 space-y-3 bg-blue-50">
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-blue-500 mr-2" />
                <span className="font-medium">Available within 24 hours</span>
              </div>
              <p className="text-sm text-muted-foreground">
                The publishing process typically takes up to 24 hours to complete. You'll receive a notification once
                your media is live in the app.
              </p>
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction>Got it</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
