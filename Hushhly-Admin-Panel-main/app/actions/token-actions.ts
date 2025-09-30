"use server"

import { connectToDatabase } from "@/lib/mongodb"
import ApiToken from "@/models/api-token"
import { revalidatePath } from "next/cache"
import { v4 as uuidv4 } from "uuid"

// Get all API tokens
export async function getApiTokens() {
  try {
    await connectToDatabase()
    const tokens = await ApiToken.find({}).sort({ createdAt: -1 })
    return tokens.map((doc) => {
      const token = doc.toObject()
      return {
        ...token,
        id: token.id || token._id.toString(),
        // Mask the token for security
        token: token.token.substring(0, 8) + "..." + token.token.substring(token.token.length - 8),
      }
    })
  } catch (error) {
    console.error("Error fetching API tokens:", error)
    return []
  }
}

// Create a new API token
export async function createApiToken(tokenData: any) {
  try {
    await connectToDatabase()
    const token = ApiToken.generateToken()
    const newToken = new ApiToken({
      ...tokenData,
      id: uuidv4(),
      token,
      isActive: true,
    })
    await newToken.save()
    revalidatePath("/api-tokens")
    // Return the full token only once
    return {
      success: true,
      id: newToken.id,
      token,
      message: "Token created successfully. Please save this token as it won't be shown again.",
    }
  } catch (error) {
    console.error("Error creating API token:", error)
    return { success: false, message: "Failed to create API token" }
  }
}

// Update an API token
export async function updateApiToken(id: string, tokenData: any) {
  try {
    await connectToDatabase()
    await ApiToken.updateOne({ id }, { $set: tokenData })
    revalidatePath("/api-tokens")
    return { success: true }
  } catch (error) {
    console.error("Error updating API token:", error)
    return { success: false, message: "Failed to update API token" }
  }
}

// Delete an API token
export async function deleteApiToken(id: string) {
  try {
    await connectToDatabase()
    await ApiToken.deleteOne({ id })
    revalidatePath("/api-tokens")
    return { success: true }
  } catch (error) {
    console.error("Error deleting API token:", error)
    return { success: false, message: "Failed to delete API token" }
  }
}

// Revoke an API token
export async function revokeApiToken(id: string) {
  try {
    await connectToDatabase()
    await ApiToken.updateOne({ id }, { $set: { isActive: false } })
    revalidatePath("/api-tokens")
    return { success: true }
  } catch (error) {
    console.error("Error revoking API token:", error)
    return { success: false, message: "Failed to revoke API token" }
  }
}

// Validate an API token
export async function validateApiToken(token: string, requiredPermissions: string[] = []) {
  try {
    await connectToDatabase()
    const apiToken = await ApiToken.findOne({ token, isActive: true })

    if (!apiToken) {
      return { valid: false, message: "Invalid or inactive token" }
    }

    // Check if token is expired
    if (apiToken.expiresAt && new Date(apiToken.expiresAt) < new Date()) {
      return { valid: false, message: "Token has expired" }
    }

    // Check permissions
    if (requiredPermissions.length > 0) {
      const hasAllPermissions = requiredPermissions.every((permission) => apiToken.permissions.includes(permission))

      if (!hasAllPermissions) {
        return { valid: false, message: "Token does not have required permissions" }
      }
    }

    // Update last used timestamp
    await ApiToken.updateOne({ _id: apiToken._id }, { $set: { lastUsed: new Date() } })

    return {
      valid: true,
      tokenId: apiToken.id,
      permissions: apiToken.permissions,
    }
  } catch (error) {
    console.error("Error validating API token:", error)
    return { valid: false, message: "Error validating token" }
  }
}
