"use client"

import { Suspense } from "react"
import dynamic from "next/dynamic"
import { LoadingSpinner } from "@/components/loading-spinner"
import { ErrorBoundary } from "@/components/error-boundary"

// Use dynamic import with no SSR to ensure client-only rendering
const AdminSettingsContent = dynamic(() => import("@/components/admin-settings-content"), {
  ssr: false,
  loading: () => <LoadingSpinner />,
})

export default function AdminSettingsWrapper() {
  return (
    <ErrorBoundary
      fallback={<div className="p-4 text-red-500">Something went wrong with the admin settings content.</div>}
    >
      <Suspense fallback={<LoadingSpinner />}>
        <AdminSettingsContent />
      </Suspense>
    </ErrorBoundary>
  )
}
