import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { Meditation } from "@/models/meditation"
import { Program } from "@/models/program"
import { MediaItem } from "@/models/media-item"
import { Theme } from "@/models/theme"
import { ApiToken } from "@/models/api-token"

export async function POST() {
  try {
    await connectToDatabase()

    // Sample meditations
    const meditations = [
      {
        id: "med-1",
        title: "Morning Mindfulness",
        description: "Start your day with peaceful awareness and intention setting.",
        duration: 10,
        category: "mindfulness",
        difficulty: "beginner",
        instructor: "Sarah Johnson",
        audioUrl: "/audio/morning-mindfulness.mp3",
        imageUrl: "/images/morning-meditation.jpg",
        tags: ["morning", "mindfulness", "awareness"],
        isPublished: true,
        createdAt: new Date("2024-01-15"),
        updatedAt: new Date("2024-01-15"),
      },
      {
        id: "med-2",
        title: "Deep Sleep Journey",
        description: "Gentle guidance to help you drift into peaceful, restorative sleep.",
        duration: 25,
        category: "sleep",
        difficulty: "beginner",
        instructor: "Michael Chen",
        audioUrl: "/audio/deep-sleep-journey.mp3",
        imageUrl: "/images/sleep-meditation.jpg",
        tags: ["sleep", "relaxation", "bedtime"],
        isPublished: true,
        createdAt: new Date("2024-01-16"),
        updatedAt: new Date("2024-01-16"),
      },
      {
        id: "med-3",
        title: "Stress Relief Breathing",
        description: "Quick and effective breathing techniques to reduce stress and anxiety.",
        duration: 8,
        category: "breathing",
        difficulty: "beginner",
        instructor: "Emma Davis",
        audioUrl: "/audio/stress-relief-breathing.mp3",
        imageUrl: "/images/breathing-meditation.jpg",
        tags: ["breathing", "stress", "anxiety", "quick"],
        isPublished: true,
        createdAt: new Date("2024-01-17"),
        updatedAt: new Date("2024-01-17"),
      },
      {
        id: "med-4",
        title: "Body Scan Relaxation",
        description: "Progressive relaxation technique to release tension throughout your body.",
        duration: 20,
        category: "body-scan",
        difficulty: "intermediate",
        instructor: "David Wilson",
        audioUrl: "/audio/body-scan-relaxation.mp3",
        imageUrl: "/images/body-scan-meditation.jpg",
        tags: ["body-scan", "relaxation", "tension-release"],
        isPublished: true,
        createdAt: new Date("2024-01-18"),
        updatedAt: new Date("2024-01-18"),
      },
      {
        id: "med-5",
        title: "Loving Kindness Practice",
        description: "Cultivate compassion and love for yourself and others.",
        duration: 15,
        category: "loving-kindness",
        difficulty: "intermediate",
        instructor: "Lisa Thompson",
        audioUrl: "/audio/loving-kindness-practice.mp3",
        imageUrl: "/images/loving-kindness-meditation.jpg",
        tags: ["loving-kindness", "compassion", "self-love"],
        isPublished: true,
        createdAt: new Date("2024-01-19"),
        updatedAt: new Date("2024-01-19"),
      },
    ]

    // Sample programs
    const programs = [
      {
        id: "prog-1",
        title: "7-Day Mindfulness Challenge",
        description: "Build a consistent mindfulness practice with daily guided sessions.",
        duration: 7,
        difficulty: "beginner",
        category: "mindfulness",
        instructor: "Sarah Johnson",
        imageUrl: "/images/mindfulness-program.jpg",
        meditations: [
          { id: "med-prog-1-1", day: 1, name: "Introduction to Mindfulness", duration: 10, isPublished: true },
          { id: "med-prog-1-2", day: 2, name: "Breath Awareness", duration: 12, isPublished: true },
          { id: "med-prog-1-3", day: 3, name: "Body Awareness", duration: 15, isPublished: true },
          { id: "med-prog-1-4", day: 4, name: "Mindful Listening", duration: 10, isPublished: true },
          { id: "med-prog-1-5", day: 5, name: "Thought Observation", duration: 18, isPublished: true },
          { id: "med-prog-1-6", day: 6, name: "Emotional Awareness", duration: 20, isPublished: true },
          { id: "med-prog-1-7", day: 7, name: "Integration Practice", duration: 25, isPublished: true },
        ],
        tags: ["mindfulness", "beginner", "daily-practice"],
        isPublished: true,
        createdAt: new Date("2024-01-10"),
        updatedAt: new Date("2024-01-10"),
      },
      {
        id: "prog-2",
        title: "14-Day Sleep Improvement",
        description: "Transform your sleep quality with progressive relaxation techniques.",
        duration: 14,
        difficulty: "beginner",
        category: "sleep",
        instructor: "Michael Chen",
        imageUrl: "/images/sleep-program.jpg",
        meditations: [
          { id: "med-prog-2-1", day: 1, name: "Sleep Preparation", duration: 10, isPublished: true },
          { id: "med-prog-2-2", day: 2, name: "Progressive Relaxation", duration: 15, isPublished: true },
          { id: "med-prog-2-3", day: 3, name: "Breathing for Sleep", duration: 12, isPublished: true },
          { id: "med-prog-2-4", day: 4, name: "Peaceful Visualization", duration: 15, isPublished: true },
          { id: "med-prog-2-5", day: 5, name: "Body Scan for Sleep", duration: 20, isPublished: true },
        ],
        tags: ["sleep", "relaxation", "bedtime"],
        isPublished: true,
        createdAt: new Date("2024-01-12"),
        updatedAt: new Date("2024-01-12"),
      },
      {
        id: "prog-3",
        title: "21-Day Stress Management",
        description: "Comprehensive program to build resilience and manage daily stress.",
        duration: 21,
        difficulty: "intermediate",
        category: "stress-relief",
        instructor: "Emma Davis",
        imageUrl: "/images/stress-program.jpg",
        meditations: [
          { id: "med-prog-3-1", day: 1, name: "Understanding Stress", duration: 8, isPublished: true },
          { id: "med-prog-3-2", day: 2, name: "Quick Stress Relief", duration: 5, isPublished: true },
          { id: "med-prog-3-3", day: 3, name: "Breathing Techniques", duration: 10, isPublished: true },
        ],
        tags: ["stress-relief", "breathing", "resilience"],
        isPublished: true,
        createdAt: new Date("2024-01-14"),
        updatedAt: new Date("2024-01-14"),
      },
    ]

    // Sample media items
    const mediaItems = [
      {
        id: "media-1",
        filename: "morning-mindfulness.mp3",
        originalName: "Morning Mindfulness Meditation.mp3",
        mimeType: "audio/mpeg",
        size: 12458752,
        duration: 600,
        url: "/audio/morning-mindfulness.mp3",
        waveform: [0.2, 0.4, 0.6, 0.8, 0.5, 0.3, 0.7, 0.9, 0.4, 0.2],
        uploadedAt: new Date("2024-01-15"),
        metadata: {
          bitrate: 128,
          sampleRate: 44100,
          channels: 2,
          format: "mp3",
        },
      },
      {
        id: "media-2",
        filename: "deep-sleep-journey.mp3",
        originalName: "Deep Sleep Journey.mp3",
        mimeType: "audio/mpeg",
        size: 31457280,
        duration: 1500,
        url: "/audio/deep-sleep-journey.mp3",
        waveform: [0.1, 0.3, 0.2, 0.4, 0.3, 0.2, 0.5, 0.3, 0.2, 0.1],
        uploadedAt: new Date("2024-01-16"),
        metadata: {
          bitrate: 128,
          sampleRate: 44100,
          channels: 2,
          format: "mp3",
        },
      },
      {
        id: "media-3",
        filename: "stress-relief-breathing.mp3",
        originalName: "Stress Relief Breathing Exercise.mp3",
        mimeType: "audio/mpeg",
        size: 9966592,
        duration: 480,
        url: "/audio/stress-relief-breathing.mp3",
        waveform: [0.3, 0.5, 0.7, 0.6, 0.4, 0.5, 0.8, 0.6, 0.3, 0.2],
        uploadedAt: new Date("2024-01-17"),
        metadata: {
          bitrate: 128,
          sampleRate: 44100,
          channels: 2,
          format: "mp3",
        },
      },
      {
        id: "media-4",
        filename: "body-scan-relaxation.mp3",
        originalName: "Body Scan Relaxation.mp3",
        mimeType: "audio/mpeg",
        size: 24903680,
        duration: 1200,
        url: "/audio/body-scan-relaxation.mp3",
        waveform: [0.2, 0.4, 0.3, 0.5, 0.4, 0.3, 0.6, 0.4, 0.2, 0.3],
        uploadedAt: new Date("2024-01-18"),
        metadata: {
          bitrate: 128,
          sampleRate: 44100,
          channels: 2,
          format: "mp3",
        },
      },
      {
        id: "media-5",
        filename: "loving-kindness-practice.mp3",
        originalName: "Loving Kindness Practice.mp3",
        mimeType: "audio/mpeg",
        size: 18677760,
        duration: 900,
        url: "/audio/loving-kindness-practice.mp3",
        waveform: [0.4, 0.6, 0.5, 0.7, 0.6, 0.4, 0.8, 0.5, 0.3, 0.4],
        uploadedAt: new Date("2024-01-19"),
        metadata: {
          bitrate: 128,
          sampleRate: 44100,
          channels: 2,
          format: "mp3",
        },
      },
    ]

    // Sample themes
    const themes = [
      {
        id: "theme-1",
        name: "Ocean Breeze",
        description: "Calming blue tones inspired by ocean waves",
        colors: {
          primary: "#0ea5e9",
          secondary: "#0284c7",
          accent: "#38bdf8",
          background: "#f0f9ff",
          surface: "#ffffff",
          text: "#0f172a",
        },
        fonts: {
          heading: "Inter",
          body: "Inter",
        },
        isActive: true,
        createdAt: new Date("2024-01-10"),
        updatedAt: new Date("2024-01-20"),
      },
      {
        id: "theme-2",
        name: "Forest Zen",
        description: "Natural green palette for peaceful meditation",
        colors: {
          primary: "#059669",
          secondary: "#047857",
          accent: "#10b981",
          background: "#f0fdf4",
          surface: "#ffffff",
          text: "#0f172a",
        },
        fonts: {
          heading: "Inter",
          body: "Inter",
        },
        isActive: false,
        createdAt: new Date("2024-01-11"),
        updatedAt: new Date("2024-01-11"),
      },
      {
        id: "theme-3",
        name: "Sunset Glow",
        description: "Warm orange and pink hues for evening relaxation",
        colors: {
          primary: "#ea580c",
          secondary: "#dc2626",
          accent: "#f97316",
          background: "#fff7ed",
          surface: "#ffffff",
          text: "#0f172a",
        },
        fonts: {
          heading: "Inter",
          body: "Inter",
        },
        isActive: false,
        createdAt: new Date("2024-01-12"),
        updatedAt: new Date("2024-01-12"),
      },
    ]

    // Sample API tokens
    const apiTokens = [
      {
        id: "token-1",
        name: "Mobile App Integration",
        description: "Token for the official Hushhly mobile application",
        token: "hsh_live_1234567890abcdef",
        permissions: ["read:meditations", "read:programs", "read:users"],
        isActive: true,
        expiresAt: new Date("2025-01-01"),
        lastUsedAt: new Date("2024-01-20"),
        createdAt: new Date("2024-01-01"),
        updatedAt: new Date("2024-01-20"),
      },
      {
        id: "token-2",
        name: "Analytics Dashboard",
        description: "Token for external analytics and reporting tools",
        token: "hsh_live_fedcba0987654321",
        permissions: ["read:analytics", "read:users", "read:subscriptions"],
        isActive: true,
        expiresAt: new Date("2024-12-31"),
        lastUsedAt: new Date("2024-01-19"),
        createdAt: new Date("2024-01-05"),
        updatedAt: new Date("2024-01-19"),
      },
    ]

    // Clear existing data
    await Meditation.deleteMany({})
    await Program.deleteMany({})
    await MediaItem.deleteMany({})
    await Theme.deleteMany({})
    await ApiToken.deleteMany({})

    // Insert sample data
    await Meditation.insertMany(meditations)
    await Program.insertMany(programs)
    await MediaItem.insertMany(mediaItems)
    await Theme.insertMany(themes)
    await ApiToken.insertMany(apiTokens)

    return NextResponse.json({
      success: true,
      message: "Database migrated successfully",
      data: {
        meditations: meditations.length,
        programs: programs.length,
        mediaItems: mediaItems.length,
        themes: themes.length,
        apiTokens: apiTokens.length,
      },
    })
  } catch (error) {
    console.error("Migration error:", error)
    return NextResponse.json({ success: false, error: "Migration failed" }, { status: 500 })
  }
}
