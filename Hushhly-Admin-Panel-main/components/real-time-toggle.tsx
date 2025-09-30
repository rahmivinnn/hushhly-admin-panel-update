"use client"

import { useState } from "react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

interface RealTimeToggleProps {
  defaultChecked?: boolean
  onChange?: (enabled: boolean) => void
}

export function RealTimeToggle({ defaultChecked = false, onChange }: RealTimeToggleProps) {
  const [enabled, setEnabled] = useState(defaultChecked)

  const handleChange = (checked: boolean) => {
    setEnabled(checked)
    if (onChange) {
      onChange(checked)
    }
  }

  return (
    <div className="flex items-center space-x-2">
      <Switch
        id="real-time"
        checked={enabled}
        onCheckedChange={handleChange}
        className={`transition-colors duration-300 ${enabled ? "bg-blue-500" : ""}`}
      />
      <Label htmlFor="real-time" className="text-sm font-medium transition-colors duration-300">
        Real-time {enabled ? "On" : "Off"}
      </Label>
    </div>
  )
}
