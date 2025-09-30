"use server"

import { connectToDatabase } from "@/lib/mongodb"
import Theme from "@/models/theme"
import ThemeVersion from "@/models/theme-version"
import { revalidatePath } from "next/cache"
import { v4 as uuidv4 } from "uuid"

// Get all themes
export async function getThemes() {
  try {
    await connectToDatabase()
    const themes = await Theme.find({}).sort({ createdAt: -1 })
    return themes.map((doc) => {
      const theme = doc.toObject()
      return {
        ...theme,
        id: theme.id || theme._id.toString(),
      }
    })
  } catch (error) {
    console.error("Error fetching themes:", error)
    return []
  }
}

// Get active theme
export async function getActiveTheme() {
  try {
    await connectToDatabase()
    const activeTheme = await Theme.findOne({ isActive: true })
    if (!activeTheme) {
      return null
    }
    const theme = activeTheme.toObject()
    return {
      ...theme,
      id: theme.id || theme._id.toString(),
    }
  } catch (error) {
    console.error("Error fetching active theme:", error)
    return null
  }
}

// Create a new theme
export async function createTheme(themeData: any) {
  try {
    await connectToDatabase()
    const themeId = uuidv4()

    // Create the theme with version 1
    const newTheme = new Theme({
      ...themeData,
      id: themeId,
      mediaAssets: themeData.mediaAssets || [],
      currentVersion: 1,
    })
    await newTheme.save()

    // Create the initial version record
    const initialVersion = new ThemeVersion({
      themeId: themeId,
      versionNumber: 1,
      name: themeData.name,
      description: themeData.description,
      primaryColor: themeData.primaryColor,
      secondaryColor: themeData.secondaryColor,
      accentColor: themeData.accentColor,
      backgroundColor: themeData.backgroundColor,
      textColor: themeData.textColor,
      logoUrl: themeData.logoUrl,
      customCss: themeData.customCss,
      mediaAssets: themeData.mediaAssets || [],
      createdBy: themeData.createdBy,
      changeDescription: "Initial version",
    })
    await initialVersion.save()

    revalidatePath("/theme-management")
    return { success: true, id: newTheme.id }
  } catch (error) {
    console.error("Error creating theme:", error)
    return { success: false, message: "Failed to create theme" }
  }
}

// Update a theme
export async function updateTheme(id: string, themeData: any) {
  try {
    await connectToDatabase()

    // Get the current theme to determine the next version number
    const currentTheme = await Theme.findOne({ id })
    if (!currentTheme) {
      return { success: false, message: "Theme not found" }
    }

    const nextVersion = currentTheme.currentVersion + 1

    // Create a new version record
    const newVersion = new ThemeVersion({
      themeId: id,
      versionNumber: nextVersion,
      name: themeData.name,
      description: themeData.description,
      primaryColor: themeData.primaryColor,
      secondaryColor: themeData.secondaryColor,
      accentColor: themeData.accentColor,
      backgroundColor: themeData.backgroundColor,
      textColor: themeData.textColor,
      logoUrl: themeData.logoUrl,
      customCss: themeData.customCss,
      mediaAssets: themeData.mediaAssets || [],
      createdBy: themeData.createdBy,
      changeDescription: themeData.changeDescription || `Updated to version ${nextVersion}`,
    })
    await newVersion.save()

    // Update the theme with the new data and increment the version
    await Theme.updateOne(
      { id },
      {
        $set: {
          ...themeData,
          currentVersion: nextVersion,
        },
      },
    )

    revalidatePath("/theme-management")
    return { success: true }
  } catch (error) {
    console.error("Error updating theme:", error)
    return { success: false, message: "Failed to update theme" }
  }
}

// Delete a theme
export async function deleteTheme(id: string) {
  try {
    await connectToDatabase()
    // Delete the theme
    await Theme.deleteOne({ id })
    // Delete all versions of the theme
    await ThemeVersion.deleteMany({ themeId: id })
    revalidatePath("/theme-management")
    return { success: true }
  } catch (error) {
    console.error("Error deleting theme:", error)
    return { success: false, message: "Failed to delete theme" }
  }
}

// Set a theme as active
export async function setActiveTheme(id: string) {
  try {
    await connectToDatabase()
    // First, deactivate all themes
    await Theme.updateMany({}, { $set: { isActive: false } })
    // Then, activate the selected theme
    await Theme.updateOne({ id }, { $set: { isActive: true } })
    revalidatePath("/theme-management")
    return { success: true }
  } catch (error) {
    console.error("Error setting active theme:", error)
    return { success: false, message: "Failed to set active theme" }
  }
}

// Add media asset to theme
export async function addMediaToTheme(themeId: string, mediaAsset: any) {
  try {
    await connectToDatabase()

    // Get the current theme
    const currentTheme = await Theme.findOne({ id: themeId })
    if (!currentTheme) {
      return { success: false, message: "Theme not found" }
    }

    const nextVersion = currentTheme.currentVersion + 1
    const mediaAssetWithId = { ...mediaAsset, id: uuidv4() }

    // Add media to the theme
    await Theme.updateOne(
      { id: themeId },
      {
        $push: { mediaAssets: mediaAssetWithId },
        $set: { currentVersion: nextVersion },
      },
    )

    // Create a new version record with the updated media assets
    const themeData = currentTheme.toObject()
    const newVersion = new ThemeVersion({
      themeId: themeId,
      versionNumber: nextVersion,
      name: themeData.name,
      description: themeData.description,
      primaryColor: themeData.primaryColor,
      secondaryColor: themeData.secondaryColor,
      accentColor: themeData.accentColor,
      backgroundColor: themeData.backgroundColor,
      textColor: themeData.textColor,
      logoUrl: themeData.logoUrl,
      customCss: themeData.customCss,
      mediaAssets: [...themeData.mediaAssets, mediaAssetWithId],
      changeDescription: `Added media: ${mediaAsset.name}`,
    })
    await newVersion.save()

    revalidatePath("/theme-management")
    return { success: true }
  } catch (error) {
    console.error("Error adding media to theme:", error)
    return { success: false, message: "Failed to add media to theme" }
  }
}

// Remove media asset from theme
export async function removeMediaFromTheme(themeId: string, mediaId: string) {
  try {
    await connectToDatabase()

    // Get the current theme
    const currentTheme = await Theme.findOne({ id: themeId })
    if (!currentTheme) {
      return { success: false, message: "Theme not found" }
    }

    // Find the media asset to get its name for the version history
    const mediaAsset = currentTheme.mediaAssets.find((asset) => asset.id === mediaId)
    if (!mediaAsset) {
      return { success: false, message: "Media asset not found" }
    }

    const nextVersion = currentTheme.currentVersion + 1

    // Remove media from the theme
    await Theme.updateOne(
      { id: themeId },
      {
        $pull: { mediaAssets: { id: mediaId } },
        $set: { currentVersion: nextVersion },
      },
    )

    // Create a new version record with the updated media assets
    const themeData = currentTheme.toObject()
    const updatedMediaAssets = themeData.mediaAssets.filter((asset) => asset.id !== mediaId)
    const newVersion = new ThemeVersion({
      themeId: themeId,
      versionNumber: nextVersion,
      name: themeData.name,
      description: themeData.description,
      primaryColor: themeData.primaryColor,
      secondaryColor: themeData.secondaryColor,
      accentColor: themeData.accentColor,
      backgroundColor: themeData.backgroundColor,
      textColor: themeData.textColor,
      logoUrl: themeData.logoUrl,
      customCss: themeData.customCss,
      mediaAssets: updatedMediaAssets,
      changeDescription: `Removed media: ${mediaAsset.name}`,
    })
    await newVersion.save()

    revalidatePath("/theme-management")
    return { success: true }
  } catch (error) {
    console.error("Error removing media from theme:", error)
    return { success: false, message: "Failed to remove media from theme" }
  }
}

// Get theme versions
export async function getThemeVersions(themeId: string) {
  try {
    await connectToDatabase()
    const versions = await ThemeVersion.find({ themeId }).sort({ versionNumber: -1 })
    return versions.map((doc) => doc.toObject())
  } catch (error) {
    console.error("Error fetching theme versions:", error)
    return []
  }
}

// Get specific theme version
export async function getThemeVersion(themeId: string, versionNumber: number) {
  try {
    await connectToDatabase()
    const version = await ThemeVersion.findOne({ themeId, versionNumber })
    if (!version) {
      return null
    }
    return version.toObject()
  } catch (error) {
    console.error("Error fetching theme version:", error)
    return null
  }
}

// Revert to a specific version
export async function revertToVersion(themeId: string, versionNumber: number) {
  try {
    await connectToDatabase()

    // Get the version to revert to
    const versionToRevert = await ThemeVersion.findOne({ themeId, versionNumber })
    if (!versionToRevert) {
      return { success: false, message: "Version not found" }
    }

    // Get the current theme
    const currentTheme = await Theme.findOne({ id: themeId })
    if (!currentTheme) {
      return { success: false, message: "Theme not found" }
    }

    const nextVersion = currentTheme.currentVersion + 1

    // Create a new version record for the revert action
    const newVersion = new ThemeVersion({
      themeId: themeId,
      versionNumber: nextVersion,
      name: versionToRevert.name,
      description: versionToRevert.description,
      primaryColor: versionToRevert.primaryColor,
      secondaryColor: versionToRevert.secondaryColor,
      accentColor: versionToRevert.accentColor,
      backgroundColor: versionToRevert.backgroundColor,
      textColor: versionToRevert.textColor,
      logoUrl: versionToRevert.logoUrl,
      customCss: versionToRevert.customCss,
      mediaAssets: versionToRevert.mediaAssets,
      changeDescription: `Reverted to version ${versionNumber}`,
    })
    await newVersion.save()

    // Update the theme with the reverted data
    await Theme.updateOne(
      { id: themeId },
      {
        $set: {
          name: versionToRevert.name,
          description: versionToRevert.description,
          primaryColor: versionToRevert.primaryColor,
          secondaryColor: versionToRevert.secondaryColor,
          accentColor: versionToRevert.accentColor,
          backgroundColor: versionToRevert.backgroundColor,
          textColor: versionToRevert.textColor,
          logoUrl: versionToRevert.logoUrl,
          customCss: versionToRevert.customCss,
          mediaAssets: versionToRevert.mediaAssets,
          currentVersion: nextVersion,
        },
      },
    )

    revalidatePath("/theme-management")
    return { success: true }
  } catch (error) {
    console.error("Error reverting to version:", error)
    return { success: false, message: "Failed to revert to version" }
  }
}
