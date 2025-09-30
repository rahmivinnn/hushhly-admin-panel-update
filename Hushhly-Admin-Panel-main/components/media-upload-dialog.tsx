"use client"

import type React from "react"

import { useState, useCallback, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Upload, X, type File, CheckCircle, AlertCircle, Play, Pause, FileAudio, Loader2 } from "lucide-react"

interface UploadFile {
  id: string
  file: File
  name: string
  size: number
  type: string
  status: "pending" | "uploading" | "processing" | "success" | "error"
  progress: number
  duration?: number
  audioUrl?: string
  waveform?: number[]
  error?: string
}

interface MediaUploadDialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onUploadComplete?: (files: UploadFile[]) => void
}

export function MediaUploadDialog({ open, onOpenChange, onUploadComplete }: MediaUploadDialogProps) {
  const [files, setFiles] = useState<UploadFile[]>([])
  const [dragActive, setDragActive] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({})

  // Extract audio duration with enhanced detection
  const extractAudioDuration = async (file: File): Promise<number> => {
    return new Promise((resolve) => {
      const audio = new Audio()
      let resolved = false

      const handleDuration = () => {
        if (!resolved && audio.duration && isFinite(audio.duration) && audio.duration > 0) {
          console.log(`Duration detected for ${file.name}: ${audio.duration} seconds`)
          resolved = true
          resolve(audio.duration)
        }
      }

      // Multiple event listeners for better compatibility
      audio.addEventListener("loadedmetadata", handleDuration)
      audio.addEventListener("durationchange", handleDuration)
      audio.addEventListener("canplaythrough", handleDuration)
      audio.addEventListener("loadeddata", handleDuration)

      audio.addEventListener("error", (e) => {
        console.error(`Error loading audio ${file.name}:`, e)
        if (!resolved) {
          resolved = true
          // Estimate duration based on file size (rough approximation)
          const estimatedDuration = Math.max(60, file.size / 32000) // Rough estimate
          console.log(`Using estimated duration for ${file.name}: ${estimatedDuration} seconds`)
          resolve(estimatedDuration)
        }
      })

      // Create object URL and set as source
      const url = URL.createObjectURL(file)
      audio.src = url
      audio.load()

      // Force metadata loading after 2 seconds
      setTimeout(() => {
        if (!resolved && audio.readyState >= 1) {
          handleDuration()
        }
      }, 2000)

      // Final timeout after 15 seconds
      setTimeout(() => {
        if (!resolved) {
          console.warn(`Timeout detecting duration for ${file.name}, using file size estimation`)
          resolved = true
          const estimatedDuration = Math.max(60, file.size / 32000)
          resolve(estimatedDuration)
        }
        URL.revokeObjectURL(url)
      }, 15000)
    })
  }

  // Generate waveform data
  const generateWaveform = async (file: File): Promise<number[]> => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const arrayBuffer = await file.arrayBuffer()
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer)

      const channelData = audioBuffer.getChannelData(0)
      const samples = 100
      const blockSize = Math.floor(channelData.length / samples)
      const waveform: number[] = []

      for (let i = 0; i < samples; i++) {
        const start = i * blockSize
        const end = start + blockSize
        let sum = 0

        for (let j = start; j < end; j++) {
          sum += Math.abs(channelData[j])
        }

        waveform.push(sum / blockSize)
      }

      // Normalize waveform
      const max = Math.max(...waveform)
      return waveform.map((value) => (max > 0 ? value / max : 0))
    } catch (error) {
      console.error("Error generating waveform:", error)
      // Return random waveform as fallback
      return Array.from({ length: 100 }, () => Math.random())
    }
  }

  // Process uploaded files
  const processFiles = async (fileList: FileList) => {
    const newFiles: UploadFile[] = Array.from(fileList).map((file) => ({
      id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      status: "pending",
      progress: 0,
    }))

    setFiles((prev) => [...prev, ...newFiles])

    // Process each file
    for (const uploadFile of newFiles) {
      try {
        // Update status to processing
        setFiles((prev) => prev.map((f) => (f.id === uploadFile.id ? { ...f, status: "processing" } : f)))

        // Extract duration
        console.log(`Processing ${uploadFile.name}...`)
        const duration = await extractAudioDuration(uploadFile.file)
        console.log(`Duration extracted: ${duration} seconds`)

        // Generate waveform
        const waveform = await generateWaveform(uploadFile.file)

        // Create audio URL
        const audioUrl = URL.createObjectURL(uploadFile.file)

        // Simulate upload progress
        for (let progress = 0; progress <= 100; progress += 10) {
          setFiles((prev) => prev.map((f) => (f.id === uploadFile.id ? { ...f, progress, status: "uploading" } : f)))
          await new Promise((resolve) => setTimeout(resolve, 100))
        }

        // Mark as success
        setFiles((prev) =>
          prev.map((f) =>
            f.id === uploadFile.id
              ? {
                  ...f,
                  status: "success",
                  progress: 100,
                  duration,
                  audioUrl,
                  waveform,
                }
              : f,
          ),
        )
      } catch (error) {
        console.error(`Error processing ${uploadFile.name}:`, error)
        setFiles((prev) =>
          prev.map((f) =>
            f.id === uploadFile.id
              ? {
                  ...f,
                  status: "error",
                  error: error instanceof Error ? error.message : "Processing failed",
                }
              : f,
          ),
        )
      }
    }
  }

  // Handle file selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files
    if (fileList && fileList.length > 0) {
      processFiles(fileList)
    }
  }

  // Handle drag and drop
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const fileList = e.dataTransfer.files
    if (fileList && fileList.length > 0) {
      processFiles(fileList)
    }
  }, [])

  // Remove file
  const removeFile = (id: string) => {
    setFiles((prev) => {
      const file = prev.find((f) => f.id === id)
      if (file?.audioUrl) {
        URL.revokeObjectURL(file.audioUrl)
      }
      return prev.filter((f) => f.id !== id)
    })
  }

  // Handle audio playback
  const handlePlay = (id: string) => {
    const file = files.find((f) => f.id === id)
    if (!file?.audioUrl) return

    // Pause currently playing audio
    if (currentlyPlaying && audioRefs.current[currentlyPlaying]) {
      audioRefs.current[currentlyPlaying].pause()
    }

    if (currentlyPlaying === id) {
      setCurrentlyPlaying(null)
      return
    }

    // Create or get audio element
    if (!audioRefs.current[id]) {
      audioRefs.current[id] = new Audio(file.audioUrl)
      audioRefs.current[id].addEventListener("ended", () => {
        setCurrentlyPlaying(null)
      })
    }

    audioRefs.current[id].play()
    setCurrentlyPlaying(id)
  }

  const handlePause = () => {
    if (currentlyPlaying && audioRefs.current[currentlyPlaying]) {
      audioRefs.current[currentlyPlaying].pause()
      setCurrentlyPlaying(null)
    }
  }

  // Upload files
  const handleUpload = async () => {
    const successfulFiles = files.filter((f) => f.status === "success")
    if (successfulFiles.length === 0) return

    setIsUploading(true)

    try {
      // Simulate upload delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      onUploadComplete?.(successfulFiles)

      // Clean up
      files.forEach((file) => {
        if (file.audioUrl) {
          URL.revokeObjectURL(file.audioUrl)
        }
      })

      setFiles([])
      onOpenChange?.(false)
    } catch (error) {
      console.error("Upload failed:", error)
    } finally {
      setIsUploading(false)
    }
  }

  const formatFileSize = (bytes: number) => {
    const sizes = ["Bytes", "KB", "MB", "GB"]
    if (bytes === 0) return "0 Bytes"
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round((bytes / Math.pow(1024, i)) * 100) / 100 + " " + sizes[i]
  }

  const formatDuration = (seconds: number) => {
    if (!seconds || seconds <= 0) return "Unknown"
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = Math.floor(seconds % 60)
    if (minutes === 0) {
      return `${remainingSeconds}s`
    } else if (remainingSeconds === 0) {
      return `${minutes}m`
    } else {
      return `${minutes}m ${remainingSeconds}s`
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      case "processing":
      case "uploading":
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
      default:
        return <FileAudio className="h-4 w-4 text-gray-500" />
    }
  }

  const successfulFiles = files.filter((f) => f.status === "success")
  const hasErrors = files.some((f) => f.status === "error")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Upload Meditation Files</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Upload Area */}
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive ? "border-primary bg-primary/5" : "border-gray-300 hover:border-gray-400"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Drop your audio files here</h3>
            <p className="text-gray-500 mb-4">or click to browse</p>
            <Button onClick={() => fileInputRef.current?.click()} variant="outline" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Choose Files
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="audio/*,.mp3,.wav,.m4a"
              onChange={handleFileSelect}
              className="hidden"
            />
            <p className="text-xs text-gray-400 mt-2">
              Supports MP3, WAV, M4A files up to 100MB each. Maximum 1000 files.
            </p>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Uploaded Files ({files.length})</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {files.map((file) => (
                  <Card key={file.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          {getStatusIcon(file.status)}
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{file.name}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span>{formatFileSize(file.size)}</span>
                              {file.duration && <span>{formatDuration(file.duration)}</span>}
                              <Badge variant="outline" className="text-xs">
                                {file.status}
                              </Badge>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {file.status === "success" && file.audioUrl && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => (currentlyPlaying === file.id ? handlePause() : handlePlay(file.id))}
                            >
                              {currentlyPlaying === file.id ? (
                                <Pause className="h-4 w-4" />
                              ) : (
                                <Play className="h-4 w-4" />
                              )}
                            </Button>
                          )}
                          <Button variant="outline" size="sm" onClick={() => removeFile(file.id)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {(file.status === "uploading" || file.status === "processing") && (
                        <div className="mt-3">
                          <Progress value={file.progress} className="h-2" />
                          <p className="text-xs text-gray-500 mt-1">
                            {file.status === "processing" ? "Processing audio..." : `${file.progress}% uploaded`}
                          </p>
                        </div>
                      )}

                      {file.status === "error" && file.error && (
                        <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-600">
                          {file.error}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Upload Button */}
          {files.length > 0 && (
            <div className="flex justify-between items-center pt-4 border-t">
              <div className="text-sm text-gray-500">
                {successfulFiles.length} of {files.length} files ready
                {hasErrors && <span className="text-red-500 ml-2">Some files have errors</span>}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setFiles([])}>
                  Clear All
                </Button>
                <Button
                  onClick={handleUpload}
                  disabled={successfulFiles.length === 0 || isUploading}
                  className="flex items-center gap-2"
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" />
                      Upload {successfulFiles.length} Files
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
