import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface UIState {
  isDarkMode: boolean
  isLoading: boolean
  notification: {
    type: "success" | "error" | "info" | "warning" | null
    message: string
  }
  sidebarOpen: boolean
  theme: "light" | "dark"
}

const initialState: UIState = {
  isDarkMode: localStorage.getItem("theme") === "dark" || false,
  isLoading: false,
  notification: { type: null, message: "" },
  sidebarOpen: true,
  theme: (localStorage.getItem("theme") as "light" | "dark") || "light",
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light"
      state.isDarkMode = !state.isDarkMode
      localStorage.setItem("theme", state.theme)
      document.documentElement.classList.toggle("dark", state.isDarkMode)
    },
    setTheme: (state, action: PayloadAction<"light" | "dark">) => {
      state.theme = action.payload
      state.isDarkMode = action.payload === "dark"
      localStorage.setItem("theme", action.payload)
      document.documentElement.classList.toggle("dark", state.isDarkMode)
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    showNotification: (
      state,
      action: PayloadAction<{
        type: "success" | "error" | "info" | "warning"
        message: string
      }>,
    ) => {
      state.notification = action.payload
    },
    clearNotification: (state) => {
      state.notification = { type: null, message: "" }
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
  },
})

export const { toggleTheme, setTheme, setLoading, showNotification, clearNotification, toggleSidebar } = uiSlice.actions

export default uiSlice.reducer
