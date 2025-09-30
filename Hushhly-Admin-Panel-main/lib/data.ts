// Reset date to current date
export const RESET_DATE = new Date()

// Categories
export const MEDITATION_CATEGORIES = [
  "Mindfulness",
  "Sleep",
  "Anxiety Relief",
  "Focus",
  "Breathing",
  "Body Scan",
  "Loving Kindness",
  "Walking Meditation",
  "Stress Relief",
  "Pain Management",
  "Gratitude",
  "Self-Compassion",
]

export const SLEEP_STORY_CATEGORIES = [
  "Fantasy",
  "Nature",
  "Adventure",
  "Mythology",
  "Historical",
  "Science Fiction",
  "Fairy Tales",
  "Travel",
  "Mystery",
  "Romance",
  "Spiritual",
  "Ocean",
  "Forest",
  "Mountain",
  "Desert",
  "Space",
  "Underwater",
  "Magical",
  "Peaceful",
  "Dreamy",
]

export const DIFFICULTY_LEVELS = ["Beginner", "Intermediate", "Advanced"]

export const PROGRAM_TYPES = ["7-Day Challenge", "21-Day Journey", "30-Day Program", "Custom Program"]

// Meditation data
export type Meditation = {
  id: string
  name: string
  category: string
  duration: number
  plays: number
  source: "Admin Panel" | "User Upload"
  createdAt: Date
  audioUrl?: string
  isPublished: boolean
  difficulty?: string
  programType?: string
}

export const meditations: Meditation[] = []

// Sleep Stories data
export type Sleep = {
  id: string
  title: string
  category: string
  duration: number
  plays: number
  uploadDate: Date | "Invalid Date"
  audioUrl?: string
  isPublished: boolean
}

export const sleepStories: Sleep[] = []

// User data - reset to 0
export type User = {
  id: string
  name: string
  email: string
  joinDate: Date
  lastActive: Date
  subscriptionStatus: "Active" | "Inactive" | "Cancelled" | "Trial"
}

export const users: User[] = []

// Mock user data
export const mockUsers = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    avatar: "/placeholder-avatar.jpg",
    role: "Admin",
    lastActive: new Date("2024-01-15T10:30:00"),
    status: "active",
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "michael@example.com",
    avatar: "/placeholder-avatar.jpg",
    role: "Editor",
    lastActive: new Date("2024-01-14T15:45:00"),
    status: "active",
  },
]

// Subscription data
export type Subscription = {
  id: string
  userId: string
  user: string
  email: string
  plan: "Monthly" | "Yearly" | "Lifetime"
  status: "Active" | "Cancelled" | "Expired"
  startDate: Date
  nextBillingDate: Date
  amount: number
  paymentMethod: string
}

export const subscriptions: Subscription[] = []

// Support tickets
export type Ticket = {
  id: string
  userId: string
  user: string
  email: string
  subject: string
  status: "Open" | "In Progress" | "Closed"
  priority: "Low" | "Medium" | "High"
  created: Date
  lastUpdated: Date
  assignedTo: string
}

export const tickets: Ticket[] = []

// Notifications & Reminders
export type Notification = {
  id: string
  title: string
  message: string
  type: "Daily" | "Weekly" | "Monthly" | "One-time"
  schedule: string
  created: Date
  status: "Active" | "Inactive"
}

export const notifications: Notification[] = []

// Dashboard stats - reset to 0
export const dashboardStats = {
  totalUsers: 0,
  activeUsers: 0,
  meditationSessions: 0,
  totalSleepStories: 0,
  userGrowth: 0,
  activeUserGrowth: 0,
  sessionGrowth: 0,
  storyGrowth: 0,
  revenue: 0,
  revenueGrowth: 0,
}

// Mock analytics data - reset to 0
export const mockAnalytics = {
  totalUsers: 0,
  activeUsers: 0,
  totalMeditations: 0,
  totalPlays: 0,
  averageSessionLength: "0:00",
  topCategories: [],
}

// Financial data - reset to 0
export type Transaction = {
  id: string
  type: "Subscription" | "Withdrawal" | "Refund"
  amount: number
  status: "Completed" | "Pending" | "Processing" | "Failed"
  date: Date
  description: string
  user?: string
  bankInfo?: string
  estimatedArrival?: Date
}

export const transactions: Transaction[] = []

export type BankAccount = {
  id: string
  bankName: string
  accountNumber: string
  accountHolderName: string
  isDefault: boolean
  lastUsed?: Date
}

export const bankAccounts: BankAccount[] = [
  {
    id: "bank-1",
    bankName: "Bank Central Asia",
    accountNumber: "••••••7890",
    accountHolderName: "Hushhly Inc.",
    isDefault: true,
  },
]

export const financialStats = {
  totalRevenue: 0,
  availableBalance: 0,
  pendingWithdrawals: 0,
  monthlySubscriptions: 0,
  yearlySubscriptions: 0,
  monthlyRevenue: 0,
  yearlyRevenue: 0,
  subscriptionGrowth: 0,
}
