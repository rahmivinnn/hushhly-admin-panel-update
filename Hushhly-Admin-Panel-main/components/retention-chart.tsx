"use client"

import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

interface RetentionChartProps {
  userSegment: string
}

export function RetentionChart({ userSegment }: RetentionChartProps) {
  const [showSegments, setShowSegments] = useState({
    all: true,
    new: true,
    returning: true,
    premium: true,
  })

  // Generate retention curve data
  const generateRetentionData = () => {
    // Days after first use
    const days = [1, 3, 7, 14, 30, 60, 90]

    // Different retention curves for different user segments
    const segments = {
      all: days.map((day) => ({
        day,
        retention: Math.max(0, 100 - Math.log(day) * 15 - Math.random() * 5),
      })),
      new: days.map((day) => ({
        day,
        retention: Math.max(0, 90 - Math.log(day) * 18 - Math.random() * 5),
      })),
      returning: days.map((day) => ({
        day,
        retention: Math.max(0, 95 - Math.log(day) * 12 - Math.random() * 5),
      })),
      premium: days.map((day) => ({
        day,
        retention: Math.max(0, 98 - Math.log(day) * 10 - Math.random() * 5),
      })),
    }

    return segments
  }

  const retentionData = generateRetentionData()

  // Get the selected segments based on user selection or userSegment prop
  const getSelectedSegments = () => {
    if (userSegment !== "all") {
      return [userSegment]
    }

    return Object.keys(showSegments).filter((segment) => showSegments[segment as keyof typeof showSegments])
  }

  const selectedSegments = getSelectedSegments()

  // Colors for different segments
  const segmentColors = {
    all: "#3b82f6",
    new: "#10b981",
    returning: "#f59e0b",
    premium: "#8b5cf6",
  }

  // Get segment name for display
  const getSegmentName = (segment: string) => {
    switch (segment) {
      case "all":
        return "All Users"
      case "new":
        return "New Users"
      case "returning":
        return "Returning Users"
      case "premium":
        return "Premium Users"
      default:
        return segment
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex flex-wrap gap-4 mb-4">
        {userSegment === "all" &&
          Object.keys(showSegments).map((segment) => (
            <div key={segment} className="flex items-center space-x-2">
              <Checkbox
                id={`segment-${segment}`}
                checked={showSegments[segment as keyof typeof showSegments]}
                onCheckedChange={(checked) => setShowSegments((prev) => ({ ...prev, [segment]: !!checked }))}
              />
              <Label
                htmlFor={`segment-${segment}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {getSegmentName(segment)}
              </Label>
            </div>
          ))}
      </div>

      <div className="flex-1 relative">
        <svg className="w-full h-full" viewBox="0 0 800 400">
          {/* X and Y axes */}
          <line x1="50" y1="350" x2="750" y2="350" stroke="#e2e8f0" strokeWidth="2" />
          <line x1="50" y1="50" x2="50" y2="350" stroke="#e2e8f0" strokeWidth="2" />

          {/* X-axis labels (days) */}
          {retentionData.all.map((point, i) => (
            <g key={`x-label-${i}`}>
              <line x1={50 + i * 100} y1="350" x2={50 + i * 100} y2="355" stroke="#94a3b8" strokeWidth="2" />
              <text
                x={50 + i * 100}
                y="375"
                textAnchor="middle"
                fontSize="12"
                fill="#64748b"
                textAnchor="middle"
                fontSize="12"
                fill="#64748b"
              >
                Day {point.day}
              </text>
            </g>
          ))}

          {/* Y-axis labels (retention %) */}
          {[0, 20, 40, 60, 80, 100].map((value, i) => (
            <g key={`y-label-${i}`}>
              <line x1="45" y1={350 - value * 3} x2="50" y2={350 - value * 3} stroke="#94a3b8" strokeWidth="2" />
              <text x="40" y={350 - value * 3 + 5} textAnchor="end" fontSize="12" fill="#64748b">
                {value}%
              </text>
              <line
                x1="50"
                y1={350 - value * 3}
                x2="750"
                y2={350 - value * 3}
                stroke="#e2e8f0"
                strokeWidth="1"
                strokeDasharray="5,5"
              />
            </g>
          ))}

          {/* Retention curves for selected segments */}
          {selectedSegments.map((segment) => {
            const data = retentionData[segment as keyof typeof retentionData]
            const color = segmentColors[segment as keyof typeof segmentColors]

            // Create the path for the line
            const pathData = data
              .map((point, i) => `${i === 0 ? "M" : "L"} ${50 + i * 100} ${350 - point.retention * 3}`)
              .join(" ")

            return (
              <g key={`curve-${segment}`}>
                <path
                  d={pathData}
                  fill="none"
                  stroke={color}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {data.map((point, i) => (
                  <circle
                    key={`point-${segment}-${i}`}
                    cx={50 + i * 100}
                    cy={350 - point.retention * 3}
                    r="5"
                    fill={color}
                  />
                ))}
              </g>
            )
          })}

          {/* Legend */}
          <g transform="translate(600, 50)">
            {selectedSegments.map((segment, i) => (
              <g key={`legend-${segment}`} transform={`translate(0, ${i * 25})`}>
                <rect width="15" height="15" fill={segmentColors[segment as keyof typeof segmentColors]} />
                <text x="25" y="12" fontSize="12" fill="#64748b">
                  {getSegmentName(segment)}
                </text>
              </g>
            ))}
          </g>

          {/* Chart title */}
          <text x="400" y="30" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#334155">
            User Retention Over Time
          </text>
        </svg>
      </div>
    </div>
  )
}
