import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { AuthState , User } from "../../types/types"

// Initialize state from localStorage if available
const initialState: AuthState = {
  user: typeof window !== "undefined" && localStorage.getItem("auth_user")
    ? JSON.parse(localStorage.getItem("auth_user")!)
    : null,
  token: typeof window !== "undefined" ? localStorage.getItem("auth_token") : null,
  refreshToken: typeof window !== "undefined" ? localStorage.getItem("refresh_token") : null,
  isAuthenticated: typeof window !== "undefined" && localStorage.getItem("auth_token") ? true : false,
  isLoading: false,
  error: null,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthStart: (state) => {
      state.isLoading = true
      state.error = null
    },
    setAuthSuccess: (state, action: PayloadAction<{ user: User; token: string; refreshToken: string }>) => {
      state.user = action.payload.user
      state.token = action.payload.token
      state.refreshToken = action.payload.refreshToken
      state.isAuthenticated = true
      state.isLoading = false

      // Save to localStorage
      localStorage.setItem("auth_user", JSON.stringify(action.payload.user))
      localStorage.setItem("auth_token", action.payload.token)
      localStorage.setItem("refresh_token", action.payload.refreshToken)
    },
    setAuthError: (state, action: PayloadAction<string>) => {
      state.error = action.payload
      state.isLoading = false
    },
    logout: (state) => {
      state.user = null
      state.token = null
      state.refreshToken = null
      state.isAuthenticated = false

      // Remove from localStorage
      localStorage.removeItem("auth_user")
      localStorage.removeItem("auth_token")
      localStorage.removeItem("refresh_token")
    },
    refreshTokenSuccess: (state, action: PayloadAction<string>) => {
      state.token = action.payload
      localStorage.setItem("auth_token", action.payload)
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload
      localStorage.setItem("auth_user", JSON.stringify(action.payload))
    },
  },
})

export const { setAuthStart, setAuthSuccess, setAuthError, logout, refreshTokenSuccess, setUser } = authSlice.actions

export default authSlice.reducer
