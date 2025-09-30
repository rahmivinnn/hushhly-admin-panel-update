import clientPromise from "./mongodb"
import type { Meditation } from "./data"
import type { MediaItem } from "@/components/media-preview"

// Collection names
const MEDITATIONS_COLLECTION = "meditations"
const MEDIA_ITEMS_COLLECTION = "media_items"
const PROGRAMS_COLLECTION = "programs"

// Get database instance
async function getDb() {
  const client = await clientPromise
  return client.db(process.env.MONGODB_DB || "hushhly_admin")
}

// Meditation operations
export async function getMeditations(): Promise<Meditation[]> {
  const db = await getDb()
  const meditations = await db.collection(MEDITATIONS_COLLECTION).find({}).toArray()
  return meditations as Meditation[]
}

export async function saveMeditation(meditation: Meditation): Promise<void> {
  const db = await getDb()
  await db.collection(MEDITATIONS_COLLECTION).updateOne({ id: meditation.id }, { $set: meditation }, { upsert: true })
}

export async function saveMeditations(meditations: Meditation[]): Promise<void> {
  const db = await getDb()

  // Use a bulk operation for better performance
  if (meditations.length > 0) {
    const bulkOps = meditations.map((meditation) => ({
      updateOne: {
        filter: { id: meditation.id },
        update: { $set: meditation },
        upsert: true,
      },
    }))

    await db.collection(MEDITATIONS_COLLECTION).bulkWrite(bulkOps)
  }
}

export async function deleteMeditation(id: string): Promise<void> {
  const db = await getDb()
  await db.collection(MEDITATIONS_COLLECTION).deleteOne({ id })
}

// Media items operations
export async function getMediaItems(): Promise<MediaItem[]> {
  const db = await getDb()
  const mediaItems = await db.collection(MEDIA_ITEMS_COLLECTION).find({}).toArray()
  return mediaItems as MediaItem[]
}

export async function saveMediaItem(mediaItem: MediaItem): Promise<void> {
  const db = await getDb()
  await db.collection(MEDIA_ITEMS_COLLECTION).updateOne({ id: mediaItem.id }, { $set: mediaItem }, { upsert: true })
}

export async function saveMediaItems(mediaItems: MediaItem[]): Promise<void> {
  const db = await getDb()

  if (mediaItems.length > 0) {
    const bulkOps = mediaItems.map((mediaItem) => ({
      updateOne: {
        filter: { id: mediaItem.id },
        update: { $set: mediaItem },
        upsert: true,
      },
    }))

    await db.collection(MEDIA_ITEMS_COLLECTION).bulkWrite(bulkOps)
  }
}

export async function deleteMediaItem(id: string): Promise<void> {
  const db = await getDb()
  await db.collection(MEDIA_ITEMS_COLLECTION).deleteOne({ id })
}

// Programs operations
export async function getPrograms(): Promise<any[]> {
  const db = await getDb()
  const programs = await db.collection(PROGRAMS_COLLECTION).find({}).toArray()
  return programs
}

export async function saveProgram(program: any): Promise<void> {
  const db = await getDb()
  await db.collection(PROGRAMS_COLLECTION).updateOne({ id: program.id }, { $set: program }, { upsert: true })
}

export async function savePrograms(programs: any[]): Promise<void> {
  const db = await getDb()

  if (programs.length > 0) {
    const bulkOps = programs.map((program) => ({
      updateOne: {
        filter: { id: program.id },
        update: { $set: program },
        upsert: true,
      },
    }))

    await db.collection(PROGRAMS_COLLECTION).bulkWrite(bulkOps)
  }
}

export async function deleteProgram(id: string): Promise<void> {
  const db = await getDb()
  await db.collection(PROGRAMS_COLLECTION).deleteOne({ id })
}

// Search operations
export async function searchMeditations(query: string): Promise<Meditation[]> {
  const db = await getDb()
  const meditations = await db
    .collection(MEDITATIONS_COLLECTION)
    .find({
      $or: [{ name: { $regex: query, $options: "i" } }, { category: { $regex: query, $options: "i" } }],
    })
    .toArray()

  return meditations as Meditation[]
}

export async function searchMediaItems(query: string): Promise<MediaItem[]> {
  const db = await getDb()
  const mediaItems = await db
    .collection(MEDIA_ITEMS_COLLECTION)
    .find({
      $or: [{ name: { $regex: query, $options: "i" } }, { category: { $regex: query, $options: "i" } }],
    })
    .toArray()

  return mediaItems as MediaItem[]
}

// Analytics operations
export async function getMeditationStats(): Promise<any> {
  const db = await getDb()

  const totalMeditations = await db.collection(MEDITATIONS_COLLECTION).countDocuments()
  const totalPublished = await db.collection(MEDITATIONS_COLLECTION).countDocuments({ isPublished: true })
  const categoryCounts = await db
    .collection(MEDITATIONS_COLLECTION)
    .aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }])
    .toArray()

  return {
    totalMeditations,
    totalPublished,
    categoryCounts,
  }
}
