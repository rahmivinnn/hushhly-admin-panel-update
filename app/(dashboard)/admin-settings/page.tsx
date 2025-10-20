import { Navbar } from "@/components/navbar"
import AdminSettingsWrapper from "@/components/admin-settings-wrapper"

// Force dynamic rendering
export const dynamic = "force-dynamic"

export default function AdminSettingsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar title="Admin Settings" searchPlaceholder="Search settings..." />
      <div className="p-6 pt-4 bg-slate-50">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight">Admin Settings</h2>
          <p className="text-muted-foreground">Configure system settings and preferences.</p>
        </div>

        <AdminSettingsWrapper />
      </div>
    </div>
  )
}
