"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent } from "@/components/ui/card"
import { Play, Pause, Volume2, VolumeX, SkipForward, SkipBack, Download, Loader2 } from "lucide-react"

interface AudioPlayerProps {
  src: string
  title: string
  duration?: number
  waveform?: number[]
  onPlay?: () => void
  onPause?: () => void
  compact?: boolean
}

export function AudioPlayer({
  src,
  title,
  duration = 0,
  waveform = [],
  onPlay,
  onPause,
  compact = false,
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [audioDuration, setAudioDuration] = useState(duration)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleLoadedMetadata = () => {
      setAudioDuration(audio.duration)
      setIsLoading(false)
    }

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
      onPause?.()
    }

    const handleLoadStart = () => {
      setIsLoading(true)
    }

    const handleCanPlay = () => {
      setIsLoading(false)
    }

    audio.addEventListener("loadedmetadata", handleLoadedMetadata)
    audio.addEventListener("timeupdate", handleTimeUpdate)
    audio.addEventListener("ended", handleEnded)
    audio.addEventListener("loadstart", handleLoadStart)
    audio.addEventListener("canplay", handleCanPlay)

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata)
      audio.removeEventListener("timeupdate", handleTimeUpdate)
      audio.removeEventListener("ended", handleEnded)
      audio.removeEventListener("loadstart", handleLoadStart)
      audio.removeEventListener("canplay", handleCanPlay)
    }
  }, [onPause])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      onPause?.()
    } else {
      audio.play()
      setIsPlaying(true)
      onPlay?.()
    }
  }

  const handleSeek = (value: number[]) => {
    const audio = audioRef.current
    if (!audio) return

    const newTime = (value[0] / 100) * audioDuration
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  const handleVolumeChange = (value: number[]) => {
    const audio = audioRef.current
    if (!audio) return

    const newVolume = value[0] / 100
    setVolume(newVolume)
    audio.volume = newVolume
    setIsMuted(newVolume === 0)
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isMuted) {
      audio.volume = volume
      setIsMuted(false)
    } else {
      audio.volume = 0
      setIsMuted(true)
    }
  }

  const skip = (seconds: number) => {
    const audio = audioRef.current
    if (!audio) return

    const newTime = Math.max(0, Math.min(audioDuration, currentTime + seconds))
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  const formatTime = (time: number) => {
    if (!time || !isFinite(time)) return "0:00"
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const progress = audioDuration > 0 ? (currentTime / audioDuration) * 100 : 0

  // Waveform click handler
  const handleWaveformClick = (index: number) => {
    const audio = audioRef.current
    if (!audio || !audioDuration) return

    const newTime = (index / waveform.length) * audioDuration
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  if (compact) {
    return (
      <Card className="w-full">
        <CardContent className="p-4">
          <audio ref={audioRef} src={src} preload="metadata" />

          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={togglePlay}
              disabled={isLoading}
              className="flex-shrink-0 bg-transparent"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-medium truncate">{title}</span>
                <span className="text-xs text-muted-foreground flex-shrink-0">
                  {formatTime(currentTime)} / {formatTime(audioDuration)}
                </span>
              </div>

              {/* Waveform or Progress Bar */}
              {waveform.length > 0 ? (
                <div className="flex items-end gap-px h-8 cursor-pointer">
                  {waveform.map((amplitude, index) => (
                    <div
                      key={index}
                      className={`flex-1 bg-gray-300 hover:bg-blue-400 transition-colors ${
                        index < (progress / 100) * waveform.length ? "bg-blue-500" : ""
                      }`}
                      style={{ height: `${Math.max(2, amplitude * 100)}%` }}
                      onClick={() => handleWaveformClick(index)}
                    />
                  ))}
                </div>
              ) : (
                <Slider value={[progress]} onValueChange={handleSeek} max={100} step={0.1} className="w-full" />
              )}
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <Button variant="ghost" size="sm" onClick={toggleMute}>
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <audio ref={audioRef} src={src} preload="metadata" />

        <div className="space-y-4">
          {/* Title */}
          <div className="text-center">
            <h3 className="font-semibold text-lg">{title}</h3>
            <p className="text-sm text-muted-foreground">
              {formatTime(currentTime)} / {formatTime(audioDuration)}
            </p>
          </div>

          {/* Waveform */}
          {waveform.length > 0 && (
            <div className="flex items-end justify-center gap-px h-16 cursor-pointer px-4">
              {waveform.map((amplitude, index) => (
                <div
                  key={index}
                  className={`flex-1 bg-gray-300 hover:bg-blue-400 transition-colors ${
                    index < (progress / 100) * waveform.length ? "bg-blue-500" : ""
                  }`}
                  style={{ height: `${Math.max(4, amplitude * 100)}%` }}
                  onClick={() => handleWaveformClick(index)}
                />
              ))}
            </div>
          )}

          {/* Progress Bar */}
          <Slider value={[progress]} onValueChange={handleSeek} max={100} step={0.1} className="w-full" />

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <Button variant="outline" size="sm" onClick={() => skip(-10)}>
              <SkipBack className="h-4 w-4" />
            </Button>

            <Button
              variant="default"
              size="lg"
              onClick={togglePlay}
              disabled={isLoading}
              className="w-16 h-16 rounded-full"
            >
              {isLoading ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ) : isPlaying ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="h-6 w-6" />
              )}
            </Button>

            <Button variant="outline" size="sm" onClick={() => skip(10)}>
              <SkipForward className="h-4 w-4" />
            </Button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-4 justify-center">
            <Button variant="ghost" size="sm" onClick={toggleMute}>
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </Button>
            <div className="w-24">
              <Slider value={[isMuted ? 0 : volume * 100]} onValueChange={handleVolumeChange} max={100} step={1} />
            </div>
            <Button variant="ghost" size="sm">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
