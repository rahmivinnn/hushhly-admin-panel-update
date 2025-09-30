import { Navbar } from "@/components/navbar"
import ThemeManagementWrapper from "@/components/theme-management-wrapper"

// Force dynamic rendering
export const dynamic = "force-dynamic"

export default function ThemeManagementPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar title="Theme Management" searchPlaceholder="Search themes..." />
      <div className="p-6 pt-4 bg-slate-50">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight">Theme Management</h2>
          <p className="text-muted-foreground">Customize the app's appearance and branding.</p>
        </div>

        <ThemeManagementWrapper />
      </div>
    </div>
  )
}
