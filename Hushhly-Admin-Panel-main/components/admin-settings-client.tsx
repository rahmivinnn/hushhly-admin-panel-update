"use client"

import { Suspense } from "react"
import { LoadingSpinner } from "@/components/loading-spinner"
import { AdminSettingsTabs } from "@/components/admin-settings-tabs"
import { ErrorBoundary } from "@/components/error-boundary"

export default function AdminSettingsClient() {
  return (
    <ErrorBoundary
      fallback={<div className="p-4 text-red-500">Something went wrong with the admin settings content.</div>}
    >
      <Suspense fallback={<LoadingSpinner />}>
        <AdminSettingsTabs />
      </Suspense>
    </ErrorBoundary>
  )
}
