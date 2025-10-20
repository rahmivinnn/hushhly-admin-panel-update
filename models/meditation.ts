import { Schema, model, models, type Document, type Model } from "mongoose"

// Define the interface for the Meditation document
export interface MeditationDocument extends Document {
  id: string
  name: string
  category: string
  description?: string
  duration: number
  plays: number
  source: string
  isPublished: boolean
  uploadDate: Date
  audioUrl?: string
  imageUrl?: string
  createdAt: Date
  updatedAt: Date
}

// Define the schema
const MeditationSchema = new Schema<MeditationDocument>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String },
    duration: { type: Number, required: true },
    plays: { type: Number, default: 0 },
    source: { type: String, required: true },
    isPublished: { type: Boolean, default: false },
    uploadDate: { type: Date, default: Date.now },
    audioUrl: { type: String },
    imageUrl: { type: String },
  },
  { timestamps: true },
)

// Create or retrieve the model
export const Meditation: Model<MeditationDocument> =
  models.Meditation || model<MeditationDocument>("Meditation", MeditationSchema)

export default Meditation
