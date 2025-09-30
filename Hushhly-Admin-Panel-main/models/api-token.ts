import { Schema, model, models, type Document, type Model } from "mongoose"
import crypto from "crypto"

// Define the interface for the API Token document
export interface ApiTokenDocument extends Document {
  id: string
  name: string
  token: string
  permissions: string[]
  lastUsed?: Date
  expiresAt?: Date
  createdAt: Date
  updatedAt: Date
  createdBy?: string
  isActive: boolean
}

// Define the schema
const ApiTokenSchema = new Schema<ApiTokenDocument>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    token: { type: String, required: true, unique: true },
    permissions: [{ type: String, required: true }],
    lastUsed: { type: Date },
    expiresAt: { type: Date },
    createdBy: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
)

// Static method to generate a new token
ApiTokenSchema.statics.generateToken = (length = 32) => crypto.randomBytes(length).toString("hex")

// Create or retrieve the model
export const ApiToken: Model<ApiTokenDocument> & { generateToken: (length?: number) => string } =
  (models.ApiToken as any) ||
  model<ApiTokenDocument, Model<ApiTokenDocument> & { generateToken: (length?: number) => string }>(
    "ApiToken",
    ApiTokenSchema,
  )

export default ApiToken
