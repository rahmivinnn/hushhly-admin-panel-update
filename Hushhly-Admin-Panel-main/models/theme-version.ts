import { Schema, model, models, type Document, type Model } from "mongoose"

// Define the interface for the ThemeVersion document
export interface ThemeVersionDocument extends Document {
  themeId: string
  versionNumber: number
  name: string
  description?: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  textColor: string
  logoUrl?: string
  customCss?: string
  mediaAssets: {
    id: string
    url: string
    type: string
    name: string
    description?: string
  }[]
  createdAt: Date
  createdBy?: string
  changeDescription?: string
}

// Define the schema
const ThemeVersionSchema = new Schema<ThemeVersionDocument>(
  {
    themeId: { type: String, required: true, index: true },
    versionNumber: { type: Number, required: true },
    name: { type: String, required: true },
    description: { type: String },
    primaryColor: { type: String, required: true },
    secondaryColor: { type: String, required: true },
    accentColor: { type: String, required: true },
    backgroundColor: { type: String, required: true },
    textColor: { type: String, required: true },
    logoUrl: { type: String },
    customCss: { type: String },
    mediaAssets: [
      {
        id: { type: String, required: true },
        url: { type: String, required: true },
        type: { type: String, required: true },
        name: { type: String, required: true },
        description: { type: String },
      },
    ],
    createdBy: { type: String },
    changeDescription: { type: String },
  },
  { timestamps: true },
)

// Create compound index for themeId and versionNumber
ThemeVersionSchema.index({ themeId: 1, versionNumber: 1 }, { unique: true })

// Create or retrieve the model
export const ThemeVersion: Model<ThemeVersionDocument> =
  models.ThemeVersion || model<ThemeVersionDocument>("ThemeVersion", ThemeVersionSchema)

export default ThemeVersion
