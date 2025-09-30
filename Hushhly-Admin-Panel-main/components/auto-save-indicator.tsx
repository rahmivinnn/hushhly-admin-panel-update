"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Clock, AlertCircle } from "lucide-react"

type SaveStatus = "saving" | "saved" | "error" | "idle"

export function AutoSaveIndicator() {
  const [status, setStatus] = useState<SaveStatus>("idle")

  useEffect(() => {
    // Simulate auto-save behavior
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setStatus("saving")
        setTimeout(() => {
          setStatus(Math.random() > 0.9 ? "error" : "saved")
          setTimeout(() => setStatus("idle"), 2000)
        }, 1000)
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  if (status === "idle") return null

  const statusConfig = {
    saving: {
      icon: Clock,
      text: "Saving...",
      variant: "secondary" as const,
      className: "text-blue-600",
    },
    saved: {
      icon: CheckCircle2,
      text: "Saved",
      variant: "secondary" as const,
      className: "text-green-600",
    },
    error: {
      icon: AlertCircle,
      text: "Save failed",
      variant: "destructive" as const,
      className: "text-red-600",
    },
  }

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Badge variant={config.variant} className={`flex items-center gap-2 ${config.className}`}>
        <Icon className="h-3 w-3" />
        {config.text}
      </Badge>
    </div>
  )
}
