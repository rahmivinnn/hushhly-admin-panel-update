import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import Theme from "@/models/theme"

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase()

    const theme = await Theme.findOne({ isActive: true })

    if (!theme) {
      return NextResponse.json({ error: "No active theme found" }, { status: 404 })
    }

    return NextResponse.json(theme)
  } catch (error) {
    console.error("Error fetching active theme:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
