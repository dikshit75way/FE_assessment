"use client"

import { useState, useCallback } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { RootState, AppDispatch } from "../store"
import { setUser } from "../store/slices/authSlice"
import type { User } from "../types/types"
export const useProfile = () => {
  const dispatch = useDispatch<AppDispatch>()
  const user = useSelector((state: RootState) => state.auth.user)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updateProfile = useCallback(
    async (updates: Partial<User>) => {
      setIsLoading(true)
      setError(null)
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800))

        if (user) {
          const updatedUser = { ...user, ...updates }
          dispatch(setUser(updatedUser))
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Update failed"
        setError(errorMessage)
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [user, dispatch],
  )

  return {
    user,
    isLoading,
    error,
    updateProfile,
  }
}
