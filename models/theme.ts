import { Schema, model, models, type Document, type Model } from "mongoose"

// Define the interface for the Theme document
export interface ThemeDocument extends Document {
  id: string
  name: string
  description?: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  textColor: string
  logoUrl?: string
  customCss?: string
  isActive: boolean
  mediaAssets: {
    id: string
    url: string
    type: string
    name: string
    description?: string
  }[]
  currentVersion: number
  createdAt: Date
  updatedAt: Date
  createdBy?: string
}

// Define the schema
const ThemeSchema = new Schema<ThemeDocument>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String },
    primaryColor: { type: String, required: true },
    secondaryColor: { type: String, required: true },
    accentColor: { type: String, required: true },
    backgroundColor: { type: String, required: true },
    textColor: { type: String, required: true },
    logoUrl: { type: String },
    customCss: { type: String },
    isActive: { type: Boolean, default: false },
    mediaAssets: [
      {
        id: { type: String, required: true },
        url: { type: String, required: true },
        type: { type: String, required: true },
        name: { type: String, required: true },
        description: { type: String },
      },
    ],
    currentVersion: { type: Number, default: 1 },
    createdBy: { type: String },
  },
  { timestamps: true },
)

// Create or retrieve the model
export const Theme: Model<ThemeDocument> = models.Theme || model<ThemeDocument>("Theme", ThemeSchema)

export default Theme
