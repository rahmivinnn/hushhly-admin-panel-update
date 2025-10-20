import { type NextRequest, NextResponse } from "next/server"
import { validateApiToken } from "@/app/actions/token-actions"
import { updateTheme, setActiveTheme } from "@/app/actions/theme-actions"
import { connectToDatabase } from "@/lib/mongodb"
import Theme from "@/models/theme"
import { revalidatePath, revalidateTag } from "next/cache"
import { v4 as uuidv4 } from "uuid"

export async function POST(request: NextRequest) {
  try {
    // Get the authorization token from the header
    const authHeader = request.headers.get("Authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ success: false, message: "Missing or invalid authorization token" }, { status: 401 })
    }

    const token = authHeader.substring(7) // Remove "Bearer " prefix

    // Validate the token
    const tokenValidation = await validateApiToken(token, ["theme:push", "media:push"])
    if (!tokenValidation.valid) {
      return NextResponse.json({ success: false, message: tokenValidation.message }, { status: 403 })
    }

    // Parse the request body
    const body = await request.json()
    const { action, data } = body

    // Handle different actions
    switch (action) {
      case "updateTheme":
        if (!data.id) {
          return NextResponse.json({ success: false, message: "Theme ID is required" }, { status: 400 })
        }

        const updateResult = await updateTheme(data.id, data)
        if (!updateResult.success) {
          return NextResponse.json({ success: false, message: updateResult.message }, { status: 500 })
        }

        // Revalidate paths that might display theme data
        revalidatePath("/theme-management")
        revalidatePath("/")
        revalidateTag("themes")

        return NextResponse.json({ success: true, message: "Theme updated successfully" })

      case "setActiveTheme":
        if (!data.id) {
          return NextResponse.json({ success: false, message: "Theme ID is required" }, { status: 400 })
        }

        const activateResult = await setActiveTheme(data.id)
        if (!activateResult.success) {
          return NextResponse.json({ success: false, message: activateResult.message }, { status: 500 })
        }

        // Revalidate paths that might display theme data
        revalidatePath("/theme-management")
        revalidatePath("/")
        revalidateTag("themes")

        return NextResponse.json({ success: true, message: "Active theme set successfully" })

      case "addMediaToTheme":
        if (!data.themeId || !data.mediaAsset) {
          return NextResponse.json(
            { success: false, message: "Theme ID and media asset are required" },
            { status: 400 },
          )
        }

        await connectToDatabase()
        await Theme.updateOne({ id: data.themeId }, { $push: { mediaAssets: { ...data.mediaAsset, id: uuidv4() } } })

        // Revalidate paths that might display theme data
        revalidatePath("/theme-management")
        revalidatePath("/")
        revalidateTag("themes")

        return NextResponse.json({ success: true, message: "Media added to theme successfully" })

      default:
        return NextResponse.json({ success: false, message: "Unknown action" }, { status: 400 })
    }
  } catch (error) {
    console.error("Error in push API:", error)
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 })
  }
}
