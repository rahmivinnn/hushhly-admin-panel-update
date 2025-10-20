"use server"

import { connectToDatabase } from "@/lib/mongodb"
import MediaItem from "@/models/media-item"
import { revalidatePath } from "next/cache"

export interface CreateMeditationData {
  name: string
  type: "meditation" | "sleep"
  category: string
  duration: number
  size: number
  audioUrl?: string
  metadata?: {
    format?: string
    bitrate?: number
    sampleRate?: number
    channels?: number
    encoding?: string
  }
  description?: string
  instructor?: string
  difficulty?: "Beginner" | "Intermediate" | "Advanced"
  tags?: string[]
  waveform?: number[]
}

export async function createMeditation(data: CreateMeditationData) {
  try {
    await connectToDatabase()

    const meditation = new MediaItem({
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      uploadDate: new Date(),
      status: "success",
      adminShared: false,
      autoSaved: false,
      isPublished: false,
      playCount: 0,
      ratingCount: 0,
    })

    await meditation.save()
    revalidatePath("/meditation-management")

    return { success: true, meditation: meditation.toObject() }
  } catch (error) {
    console.error("Error creating meditation:", error)
    return { success: false, error: "Failed to create meditation" }
  }
}

export async function getMeditations() {
  try {
    await connectToDatabase()
    const meditations = await MediaItem.find({}).sort({ createdAt: -1 }).lean()
    return { success: true, meditations }
  } catch (error) {
    console.error("Error fetching meditations:", error)
    return { success: false, error: "Failed to fetch meditations" }
  }
}

export async function updateMeditation(id: string, data: Partial<CreateMeditationData>) {
  try {
    await connectToDatabase()

    const meditation = await MediaItem.findOneAndUpdate({ id }, { ...data, updatedAt: new Date() }, { new: true })

    if (!meditation) {
      return { success: false, error: "Meditation not found" }
    }

    revalidatePath("/meditation-management")
    return { success: true, meditation: meditation.toObject() }
  } catch (error) {
    console.error("Error updating meditation:", error)
    return { success: false, error: "Failed to update meditation" }
  }
}

export async function deleteMeditation(id: string) {
  try {
    await connectToDatabase()

    const meditation = await MediaItem.findOneAndDelete({ id })

    if (!meditation) {
      return { success: false, error: "Meditation not found" }
    }

    revalidatePath("/meditation-management")
    return { success: true }
  } catch (error) {
    console.error("Error deleting meditation:", error)
    return { success: false, error: "Failed to delete meditation" }
  }
}

export async function publishMeditation(id: string) {
  try {
    await connectToDatabase()

    const meditation = await MediaItem.findOneAndUpdate(
      { id },
      {
        isPublished: true,
        publishedAt: new Date(),
        status: "published",
        updatedAt: new Date(),
      },
      { new: true },
    )

    if (!meditation) {
      return { success: false, error: "Meditation not found" }
    }

    revalidatePath("/meditation-management")
    return { success: true, meditation: meditation.toObject() }
  } catch (error) {
    console.error("Error publishing meditation:", error)
    return { success: false, error: "Failed to publish meditation" }
  }
}

export async function incrementPlayCount(id: string) {
  try {
    await connectToDatabase()

    const meditation = await MediaItem.findOneAndUpdate(
      { id },
      {
        $inc: { playCount: 1 },
        lastPlayed: new Date(),
        updatedAt: new Date(),
      },
      { new: true },
    )

    if (!meditation) {
      return { success: false, error: "Meditation not found" }
    }

    return { success: true, meditation: meditation.toObject() }
  } catch (error) {
    console.error("Error incrementing play count:", error)
    return { success: false, error: "Failed to update play count" }
  }
}
