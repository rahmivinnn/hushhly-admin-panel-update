import { Navbar } from "@/components/navbar"
import FinancialManagementWrapper from "@/components/financial-management-wrapper"

// Force dynamic rendering
export const dynamic = "force-dynamic"

export default function FinancialManagementPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar title="Financial Management" searchPlaceholder="Search transactions..." />
      <div className="p-6 pt-4 bg-slate-50">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight">Financial Overview</h2>
          <p className="text-muted-foreground">Manage your revenue, withdrawals, and bank accounts.</p>
        </div>

        <FinancialManagementWrapper />
      </div>
    </div>
  )
}
