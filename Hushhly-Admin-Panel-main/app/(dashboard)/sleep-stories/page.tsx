import { Navbar } from "@/components/navbar"
import SleepStoriesWrapper from "@/components/sleep-stories-wrapper"

// Make this route dynamic to avoid static generation issues
export const dynamic = "force-dynamic"

export default function SleepStoriesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar title="Sleep Stories" searchPlaceholder="Search sleep stories..." />
      <div className="p-6 pt-4 bg-slate-50">
        <SleepStoriesWrapper />
      </div>
    </div>
  )
}
