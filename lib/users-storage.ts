import fs from "fs"
import path from "path"
import { v4 as uuidv4 } from "uuid"
import bcrypt from "bcryptjs"

export interface StoredUser {
  id: string
  email: string
  name: string
  passwordHash: string
  role: "admin" | "user"
  createdAt: string
  updatedAt: string
}

const dataDir = path.join(process.cwd(), "data")
const usersFile = path.join(dataDir, "users.json")

async function ensureDirAndFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  if (!fs.existsSync(usersFile)) {
    const defaultPassword = "admin" // default password
    const passwordHash = bcrypt.hashSync(defaultPassword, 10)
    const defaultUser: StoredUser = {
      id: uuidv4(),
      email: "hushhly123@gmail.com",
      name: "Admin",
      passwordHash,
      role: "admin",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    fs.writeFileSync(usersFile, JSON.stringify([defaultUser], null, 2), "utf-8")
  }
}

export async function loadUsers(): Promise<StoredUser[]> {
  await ensureDirAndFile()
  try {
    const raw = fs.readFileSync(usersFile, "utf-8")
    const users = JSON.parse(raw) as StoredUser[]
    return users
  } catch (e) {
    return []
  }
}

export async function saveUsers(users: StoredUser[]): Promise<void> {
  await ensureDirAndFile()
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), "utf-8")
}

export async function getUserByEmail(email: string): Promise<StoredUser | null> {
  const users = await loadUsers()
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
  return user || null
}

export async function createUser(
  email: string,
  name: string,
  password: string,
  role: "admin" | "user" = "user",
): Promise<StoredUser> {
  const users = await loadUsers()
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error("Email already exists")
  }
  const passwordHash = bcrypt.hashSync(password, 10)
  const user: StoredUser = {
    id: uuidv4(),
    email,
    name,
    passwordHash,
    role,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  users.push(user)
  await saveUsers(users)
  return user
}