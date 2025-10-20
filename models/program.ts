import { Schema, model, models, type Document, type Model } from "mongoose"

// Define the interface for a meditation in a program
interface ProgramMeditation {
  id: string
  day: number
  name: string
  duration: number
  isPublished: boolean
  audioUrl?: string
}

// Define the interface for the Program document
export interface ProgramDocument extends Document {
  id: string
  title: string
  description: string
  category: string
  days: number
  meditations: ProgramMeditation[]
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
}

// Define the schema for a meditation in a program
const ProgramMeditationSchema = new Schema({
  id: { type: String, required: true },
  day: { type: Number, required: true },
  name: { type: String, required: true },
  duration: { type: Number, required: true },
  isPublished: { type: Boolean, default: false },
  audioUrl: { type: String },
})

// Define the schema for a program
const ProgramSchema = new Schema<ProgramDocument>(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    days: { type: Number, required: true },
    meditations: [ProgramMeditationSchema],
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true },
)

// Create or retrieve the model
export const Program: Model<ProgramDocument> = models.Program || model<ProgramDocument>("Program", ProgramSchema)

export default Program
