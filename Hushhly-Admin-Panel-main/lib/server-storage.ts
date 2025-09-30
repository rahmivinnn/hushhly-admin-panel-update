"use server"

import fs from "fs"
import path from "path"
import type { Meditation } from "./data"
import type { MediaItem } from "@/components/media-preview"

// Define the data directory path
const DATA_DIR = path.join(process.cwd(), "data")

// Ensure the data directory exists
const ensureDataDir = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
}

// Define file paths for different data types
const MEDITATIONS_FILE = path.join(DATA_DIR, "meditations.json")
const MEDIA_ITEMS_FILE = path.join(DATA_DIR, "media-items.json")
const PROGRAMS_FILE = path.join(DATA_DIR, "programs.json")

// Generic function to save data to a file
async function saveData<T>(filePath: string, data: T): Promise<void> {
  ensureDataDir()

  try {
    await fs.promises.writeFile(filePath, JSON.stringify(data, null, 2))
    console.log(`Data saved to ${filePath}`)
  } catch (error) {
    console.error(`Error saving data to ${filePath}:`, error)
    throw new Error(`Failed to save data: ${error.message}`)
  }
}

// Generic function to load data from a file
async function loadData<T>(filePath: string, defaultData: T): Promise<T> {
  ensureDataDir()

  try {
    if (fs.existsSync(filePath)) {
      const data = await fs.promises.readFile(filePath, "utf8")
      return JSON.parse(data) as T
    }

    // If file doesn't exist, create it with default data
    await saveData(filePath, defaultData)
    return defaultData
  } catch (error) {
    console.error(`Error loading data from ${filePath}:`, error)
    return defaultData
  }
}

// Specific functions for meditation data
export async function saveMeditations(meditations: Meditation[]): Promise<void> {
  return saveData(MEDITATIONS_FILE, meditations)
}

export async function loadMeditations(defaultMeditations: Meditation[]): Promise<Meditation[]> {
  return loadData(MEDITATIONS_FILE, defaultMeditations)
}

// Specific functions for media items
export async function saveMediaItems(mediaItems: MediaItem[]): Promise<void> {
  return saveData(MEDIA_ITEMS_FILE, mediaItems)
}

export async function loadMediaItems(defaultMediaItems: MediaItem[]): Promise<MediaItem[]> {
  return loadData(MEDIA_ITEMS_FILE, defaultMediaItems)
}

// Specific functions for programs
export async function savePrograms(programs: any[]): Promise<void> {
  return saveData(PROGRAMS_FILE, programs)
}

export async function loadPrograms(defaultPrograms: any[]): Promise<any[]> {
  return loadData(PROGRAMS_FILE, defaultPrograms)
}
