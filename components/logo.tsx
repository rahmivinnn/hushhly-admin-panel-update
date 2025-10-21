import Link from "next/link"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Hushhly Admin" className={cn("flex items-center", className)}>
      <div className="h-8 w-8 rounded-md bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
        H
      </div>
      <span className="sr-only">Hushhly Admin</span>
    </Link>
  )
}