"use client"

import dynamic from "next/dynamic"
import { LoadingSpinner } from "./loading-spinner"

const MeditationManagementContent = dynamic(
  () => import("./meditation-management-content").then((mod) => ({ default: mod.MeditationManagementContent })),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner />
      </div>
    ),
  },
)

export function MeditationManagementWrapper() {
  return <MeditationManagementContent />
}
