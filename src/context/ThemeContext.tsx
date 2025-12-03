"use client"

import type React from "react"
import { createContext, useContext, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../store"
import { toggleTheme, setTheme } from "../store/slices/uiSlice"


interface ThemeContextType {
  isDarkMode: boolean
  toggleTheme: () => void
  setTheme: (theme: "light" | "dark") => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useDispatch()
  const { isDarkMode, theme } = useSelector((state: RootState) => state.ui)

  useEffect(() => {
    const isDark = theme === "dark"
    document.documentElement.classList.toggle("dark", isDark)
  }, [theme])

  const handleToggleTheme = () => {
    dispatch(toggleTheme())
  }

  const handleSetTheme = (newTheme: "light" | "dark") => {
    dispatch(setTheme(newTheme))
  }

  return (
    <ThemeContext.Provider
      value={{
        isDarkMode,
        toggleTheme: handleToggleTheme,
        setTheme: handleSetTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return context
}
