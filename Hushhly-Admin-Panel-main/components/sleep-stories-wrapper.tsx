"use client"

import dynamic from "next/dynamic"
import { LoadingSpinner } from "@/components/loading-spinner"

// Use dynamic import with ssr: false in this client component
const SleepStoriesContent = dynamic(() => import("@/components/sleep-stories-content"), {
  ssr: false,
  loading: () => <LoadingSpinner />,
})

export default function SleepStoriesWrapper() {
  return <SleepStoriesContent />
}
