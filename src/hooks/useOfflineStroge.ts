"use client"

import { useState, useCallback, useEffect } from "react"

// Simulated IndexedDB/WatermelonDB interface
interface StorageData {
  [key: string]: any
}

export const useOfflineStorage = (storeName: string) => {
  const [data, setData] = useState<StorageData>({})
  const [isLoading, setIsLoading] = useState(true)

  // Initialize storage from localStorage (simulating IndexedDB)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(`${storeName}_data`)
      if (stored) {
        setData(JSON.parse(stored))
      }
    } catch (error) {
      console.error("Failed to load offline data:", error)
    } finally {
      setIsLoading(false)
    }
  }, [storeName])

  const save = useCallback(
    (key: string, value: any) => {
      const updated = { ...data, [key]: value }
      setData(updated)
      try {
        localStorage.setItem(`${storeName}_data`, JSON.stringify(updated))
      } catch (error) {
        console.error("Failed to save offline data:", error)
      }
    },
    [data, storeName],
  )

  const remove = useCallback(
    (key: string) => {
      const updated = { ...data }
      delete updated[key]
      setData(updated)
      try {
        localStorage.setItem(`${storeName}_data`, JSON.stringify(updated))
      } catch (error) {
        console.error("Failed to remove offline data:", error)
      }
    },
    [data, storeName],
  )

  const get = useCallback((key: string) => data[key], [data])

  const clear = useCallback(() => {
    setData({})
    try {
      localStorage.removeItem(`${storeName}_data`)
    } catch (error) {
      console.error("Failed to clear offline data:", error)
    }
  }, [storeName])

  return { data, isLoading, save, remove, get, clear }
}
