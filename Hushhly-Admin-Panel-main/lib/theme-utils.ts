"use client"

import { useEffect } from "react"

import { useState } from "react"

import { getCookie, setCookie } from "cookies-next"
import type { ThemeDocument } from "@/models/theme"

// Apply theme to document
export function applyTheme(theme: ThemeDocument | null) {
  if (!theme) return

  // Create a style element
  const style = document.createElement("style")
  style.id = "dynamic-theme"

  // Remove any existing dynamic theme
  const existingStyle = document.getElementById("dynamic-theme")
  if (existingStyle) {
    existingStyle.remove()
  }

  // Create CSS variables
  const css = `
    :root {
      --primary: ${theme.primaryColor};
      --secondary: ${theme.secondaryColor};
      --accent: ${theme.accentColor};
      --background: ${theme.backgroundColor};
      --text: ${theme.textColor};
    }
    
    body {
      background-color: ${theme.backgroundColor};
      color: ${theme.textColor};
    }
    
    ${theme.customCss || ""}
  `

  style.textContent = css
  document.head.appendChild(style)

  // Store theme preference
  setCookie("theme-id", theme.id)
}

// Get theme from cookie
export function getThemePreference(): string | null {
  return getCookie("theme-id") as string | null
}

// Create a theme hook
export function useTheme() {
  const [currentTheme, setCurrentTheme] = useState<ThemeDocument | null>(null)

  useEffect(() => {
    // Load theme from API or localStorage
    const loadTheme = async () => {
      try {
        const themeId = getThemePreference()
        if (themeId) {
          // Fetch theme from API
          const response = await fetch(`/api/themes/${themeId}`)
          if (response.ok) {
            const theme = await response.json()
            setCurrentTheme(theme)
            applyTheme(theme)
          }
        } else {
          // Fetch active theme
          const response = await fetch("/api/themes/active")
          if (response.ok) {
            const theme = await response.json()
            setCurrentTheme(theme)
            applyTheme(theme)
          }
        }
      } catch (error) {
        console.error("Error loading theme:", error)
      }
    }

    loadTheme()
  }, [])

  return { currentTheme, setCurrentTheme }
}
