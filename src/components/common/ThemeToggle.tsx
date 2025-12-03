"use client"

import type React from "react"
import { useTheme } from "../../context/ThemeContext"
import { motion } from "framer-motion"

const ThemeToggle: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme()

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-muted text-foreground hover:bg-muted/80 transition-colors relative"
      aria-label="Toggle theme"
    >
      <motion.div initial={false} animate={{ rotate: isDarkMode ? 180 : 0 }} transition={{ duration: 0.3 }}>
        {isDarkMode ? "🌙" : "☀️"}
      </motion.div>
    </motion.button>
  )
}

export default ThemeToggle
