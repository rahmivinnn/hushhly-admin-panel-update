"use client"

import { Suspense } from "react"
import dynamic from "next/dynamic"
import { LoadingSpinner } from "@/components/loading-spinner"
import { ErrorBoundary } from "@/components/error-boundary"

// Use dynamic import with no SSR to ensure client-only rendering
const FinancialManagementContent = dynamic(() => import("@/components/financial-management-content"), {
  ssr: false,
  loading: () => <LoadingSpinner />,
})

export default function FinancialManagementWrapper() {
  return (
    <ErrorBoundary
      fallback={<div className="p-4 text-red-500">Something went wrong with the financial management content.</div>}
    >
      <Suspense fallback={<LoadingSpinner />}>
        <FinancialManagementContent />
      </Suspense>
    </ErrorBoundary>
  )
}
