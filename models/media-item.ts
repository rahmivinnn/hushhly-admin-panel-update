import mongoose from "mongoose"

const MediaItemSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  type: {
    type: String,
    required: true,
    enum: ["meditation", "sleep"],
  },
  category: {
    type: String,
    required: true,
  },
  duration: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: (v: number) => v > 0,
      message: "Duration must be greater than 0 seconds",
    },
  },
  size: {
    type: Number,
    required: true,
    min: 0,
  },
  uploadDate: {
    type: Date,
    required: true,
    default: Date.now,
  },
  status: {
    type: String,
    required: true,
    enum: ["pending", "processing", "uploading", "success", "published", "saved", "error"],
    default: "pending",
  },
  waveform: [
    {
      type: Number,
      min: 0,
      max: 1,
    },
  ],
  programId: {
    type: String,
    required: false,
  },
  programDay: {
    type: Number,
    required: false,
    min: 1,
    max: 7,
  },
  adminShared: {
    type: Boolean,
    default: false,
  },
  autoSaved: {
    type: Boolean,
    default: false,
  },
  audioUrl: {
    type: String,
    required: false,
  },
  metadata: {
    format: String,
    bitrate: Number,
    sampleRate: Number,
    channels: Number,
    encoding: String,
  },
  tags: [String],
  isPublished: {
    type: Boolean,
    default: false,
  },
  publishedAt: {
    type: Date,
    required: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  description: {
    type: String,
    required: false,
  },
  instructor: {
    type: String,
    required: false,
  },
  difficulty: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced"],
    required: false,
  },
  benefits: [String],
  playCount: {
    type: Number,
    default: 0,
  },
  lastPlayed: {
    type: Date,
    required: false,
  },
  averageRating: {
    type: Number,
    min: 0,
    max: 5,
    required: false,
  },
  ratingCount: {
    type: Number,
    default: 0,
  },
})

// Indexes for better performance
MediaItemSchema.index({ type: 1, category: 1 })
MediaItemSchema.index({ createdAt: -1 })
MediaItemSchema.index({ duration: 1 })
MediaItemSchema.index({ status: 1 })
MediaItemSchema.index({ programId: 1, programDay: 1 })
MediaItemSchema.index({ isPublished: 1 })

// Virtual for formatted duration
MediaItemSchema.virtual("formattedDuration").get(function () {
  if (!this.duration) return "0:00"
  const minutes = Math.floor(this.duration / 60)
  const seconds = Math.floor(this.duration % 60)
  return `${minutes}:${seconds.toString().padStart(2, "0")}`
})

// Pre-save middleware to update timestamps
MediaItemSchema.pre("save", function (next) {
  this.updatedAt = new Date()
  next()
})

// Pre-save middleware to validate duration
MediaItemSchema.pre("save", function (next) {
  if (this.duration <= 0) {
    next(new Error("Duration must be greater than 0 seconds"))
  } else {
    next()
  }
})

const MediaItem = mongoose.models.MediaItem || mongoose.model("MediaItem", MediaItemSchema)

export default MediaItem
export { MediaItem }
