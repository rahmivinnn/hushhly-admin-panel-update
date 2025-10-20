import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import ThemeVersion from "@/models/theme-version"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const themeId = params.id

    // Get query parameters
    const url = new URL(request.url)
    const versionNumber = url.searchParams.get("version")

    await connectToDatabase()

    if (versionNumber) {
      // Get specific version
      const version = await ThemeVersion.findOne({
        themeId,
        versionNumber: Number.parseInt(versionNumber),
      })

      if (!version) {
        return NextResponse.json({ error: "Version not found" }, { status: 404 })
      }

      return NextResponse.json(version)
    } else {
      // Get all versions
      const versions = await ThemeVersion.find({ themeId }).sort({ versionNumber: -1 })

      return NextResponse.json(versions)
    }
  } catch (error) {
    console.error("Error fetching theme versions:", error)
    return NextResponse.json({ error: "Failed to fetch theme versions" }, { status: 500 })
  }
}
