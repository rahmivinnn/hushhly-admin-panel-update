import { NextResponse } from "next/server"
import { loadMediaItems } from "@/lib/server-storage"

export async function GET() {
  try {
    // Load from file-based storage. If none, defaults to empty list
    const items = await loadMediaItems([])
    return NextResponse.json({ success: true, meditations: items })
  } catch (error: any) {
    console.error("Error loading meditations:", error)
    return NextResponse.json({ success: false, error: "Failed to load meditations" }, { status: 500 })
  }
}