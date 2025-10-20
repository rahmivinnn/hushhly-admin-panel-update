import { NextResponse } from "next/server"
import { saveMediaItems, loadMediaItems } from "@/lib/server-storage"
import { MEDITATION_CATEGORIES } from "@/lib/data"

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

const EN_INSTRUCTORS = [
  "Sarah Johnson",
  "Michael Chen",
  "Emma Davis",
  "David Wilson",
  "Lisa Thompson",
  "James Anderson",
  "Olivia Brown",
  "Ethan Miller",
  "Ava Taylor",
  "Noah Martin",
]

const EN_TAGS_BASE = [
  "mindfulness",
  "calm",
  "relaxation",
  "focus",
  "anxiety",
  "breathing",
  "gratitude",
  "self-compassion",
  "sleep",
  "stress relief",
]

function generateMeditation(index: number) {
  const category = pick(MEDITATION_CATEGORIES)
  const duration = randomInt(300, 1800) // 5–30 minutes in seconds
  const sizeBytes = randomInt(5 * 1024 * 1024, 50 * 1024 * 1024) // 5–50MB
  const isPublished = Math.random() < 0.4 // ~40% published
  const status = isPublished ? "published" : "success"
  const difficultyPool = ["Beginner", "Intermediate", "Advanced"] as const

  const titleFragments = [
    "Guided",
    "Calm",
    "Deep",
    "Gentle",
    "Peaceful",
    "Focused",
    "Warm",
    "Soothing",
    "Balanced",
    "Grounded",
  ]
  const name = `${pick(titleFragments)} ${category}`

  return {
    id: `med-en-${index + 1}`,
    name: `English Meditation #${index + 1}: ${name}`,
    type: "meditation" as const,
    category,
    duration,
    size: sizeBytes,
    uploadDate: new Date(Date.now() - randomInt(0, 30) * 24 * 60 * 60 * 1000).toISOString(),
    status: status as any,
    adminShared: true,
    autoSaved: true,
    audioUrl: undefined, // optional placeholder
    metadata: {
      format: "MP3",
      bitrate: 128,
      sampleRate: 44100,
      channels: 2,
      encoding: "CBR",
    },
    tags: Array.from({ length: randomInt(2, 5) }, () => pick(EN_TAGS_BASE)),
    isPublished,
    publishedAt: isPublished ? new Date().toISOString() : undefined,
    description: `A ${category.toLowerCase()} practice to cultivate presence and ease. Duration ${Math.round(
      duration / 60,
    )} minutes.`,
    instructor: pick(EN_INSTRUCTORS),
    difficulty: pick(difficultyPool),
    benefits: ["Reduces stress", "Improves focus", "Enhances well-being"],
    playCount: randomInt(0, 5000),
    ratingCount: randomInt(0, 500),
    averageRating: Math.round((Math.random() * 2 + 3) * 10) / 10, // 3.0–5.0
  }
}

export async function POST() {
  try {
    const existing = await loadMediaItems([])
    if (existing && existing.length >= 1000) {
      return NextResponse.json({ success: true, seeded: 0, total: existing.length, message: "Already seeded" })
    }

    const meditations = Array.from({ length: 1000 }, (_, i) => generateMeditation(i))

    await saveMediaItems(meditations as any)
    return NextResponse.json({ success: true, seeded: meditations.length, total: meditations.length })
  } catch (error: any) {
    console.error("Seed error:", error)
    return NextResponse.json({ success: false, error: "Failed to seed meditations" }, { status: 500 })
  }
}