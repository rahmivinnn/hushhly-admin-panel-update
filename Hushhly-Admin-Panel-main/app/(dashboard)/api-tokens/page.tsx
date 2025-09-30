import { Navbar } from "@/components/navbar"
import ApiTokensWrapper from "@/components/api-tokens-wrapper"

// Force dynamic rendering
export const dynamic = "force-dynamic"

export default function ApiTokensPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar title="API Tokens" searchPlaceholder="Search tokens..." />
      <div className="p-6 pt-4 bg-slate-50">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight">API Token Management</h2>
          <p className="text-muted-foreground">Create and manage API tokens for external integrations.</p>
        </div>

        <ApiTokensWrapper />
      </div>
    </div>
  )
}
