"use client"

import { useState, useEffect, useCallback } from "react"
import { useToast } from "./use-toast"

export function useServerStorage<T>(
  initialData: T[],
  loadDataFn: () => Promise<T[]>,
  saveDataFn: (data: T[]) => Promise<{ success: boolean; message: string }>,
): [T[], (newData: T[]) => Promise<void>, boolean, boolean, Error | null] {
  const [data, setData] = useState<T[]>(initialData)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isSaving, setIsSaving] = useState<boolean>(false)
  const [error, setError] = useState<Error | null>(null)
  const { toast } = useToast()

  // Load data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        const loadedData = await loadDataFn()
        setData(loadedData)
        setError(null)
      } catch (err) {
        console.error("Error loading data:", err)
        setError(err instanceof Error ? err : new Error("Failed to load data"))
        toast({
          title: "Error loading data",
          description: "There was a problem loading your data. Using default data instead.",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [initialData, loadDataFn, toast])

  // Function to update data
  const updateData = useCallback(
    async (newData: T[]) => {
      try {
        setIsSaving(true)
        const result = await saveDataFn(newData)

        if (result.success) {
          setData(newData)
          setError(null)
          toast({
            title: "Changes saved",
            description: result.message || "Your changes have been saved successfully.",
          })
        } else {
          throw new Error(result.message || "Failed to save data")
        }
      } catch (err) {
        console.error("Error saving data:", err)
        setError(err instanceof Error ? err : new Error("Failed to save data"))
        toast({
          title: "Error saving changes",
          description: err.message || "There was a problem saving your changes. Please try again.",
          variant: "destructive",
        })
      } finally {
        setIsSaving(false)
      }
    },
    [saveDataFn, toast],
  )

  return [data, updateData, isLoading, isSaving, error]
}
