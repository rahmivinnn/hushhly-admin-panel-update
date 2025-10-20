"use client"

import { Suspense } from "react"
import dynamic from "next/dynamic"
import { LoadingSpinner } from "@/components/loading-spinner"
import { ErrorBoundary } from "@/components/error-boundary"

// Use dynamic import with no SSR to ensure client-only rendering
const ApiTokenContent = dynamic(() => import("@/components/api-token-content"), {
  ssr: false,
  loading: () => <LoadingSpinner />,
})

export default function ApiTokensWrapper() {
  return (
    <ErrorBoundary fallback={<div className="p-4 text-red-500">Something went wrong with the API tokens content.</div>}>
      <Suspense fallback={<LoadingSpinner />}>
        <ApiTokenContent />
      </Suspense>
    </ErrorBoundary>
  )
}
