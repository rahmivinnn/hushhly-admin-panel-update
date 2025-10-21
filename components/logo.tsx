import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Hushhly Admin" className={cn("flex items-center gap-2", className)}>
      <Image src="/hushhly-logo.png" width={32} height={32} alt="Hushhly logo" className="h-8 w-8" />
      <span className="sr-only">Hushhly Admin</span>
    </Link>
  )
}