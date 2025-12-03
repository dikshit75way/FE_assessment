"use client"

import { useDispatch, useSelector } from "react-redux"
import { useCallback } from "react"
import type { RootState, AppDispatch } from "../store"
import { setAuthStart, setAuthSuccess, setAuthError, logout } from "../store/slices/authSlice"
import type { User } from "../types/types"


// Mock JWT tokens for demonstration
const generateMockToken = (userId: string): string => {
  return btoa(JSON.stringify({ userId, iat: Date.now() }))
}

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>()
  const auth = useSelector((state: RootState) => state.auth)

  const login = useCallback(
    async (email: string, password: string) => {
      dispatch(setAuthStart())
      try {
        // Mock API call
        await new Promise((resolve) => setTimeout(resolve, 1000))
       
        console.log("debbuging the email in useAuth" , email)
        const mockUser: User = {
          id: `user_${Date.now()}`,
          name: email.split("@")[1],
          email,
          phone: "+1234567890",
          role: email.includes("admin") ? "admin" : email.includes("staff") ? "staff" : "client",
          createdAt: new Date().toISOString(),
        }

        const token = generateMockToken(mockUser.id)
        const refreshToken = generateMockToken(mockUser.id + "_refresh")

        dispatch(
          setAuthSuccess({
            user: mockUser,
            token,
            refreshToken,
          }),
        )

        return mockUser
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Login failed"
        dispatch(setAuthError(errorMessage))
        throw error
      }
    },
    [dispatch],
  )

  const logout_ = useCallback(() => {
    dispatch(logout())
  }, [dispatch])

  return {
    ...auth,
    login,
    logout: logout_,
  }
}
