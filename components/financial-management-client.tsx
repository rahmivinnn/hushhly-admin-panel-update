"use client"

import { Suspense } from "react"
import { LoadingSpinner } from "@/components/loading-spinner"
import { FinancialManagementTabs } from "@/components/financial-management-tabs"
import { ErrorBoundary } from "@/components/error-boundary"

export default function FinancialManagementClient() {
  return (
    <ErrorBoundary
      fallback={<div className="p-4 text-red-500">Something went wrong with the financial management content.</div>}
    >
      <Suspense fallback={<LoadingSpinner />}>
        <FinancialManagementTabs />
      </Suspense>
    </ErrorBoundary>
  )
}
