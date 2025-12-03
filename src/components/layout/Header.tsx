"use client"

import type React from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { useAuth } from "../../hooks/useAuth"
import { useDispatch } from "react-redux"
import { logout } from "../../store/slices/authSlice"

const Header: React.FC = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const dispatch = useDispatch()

  const handleLogout = () => {
    dispatch(logout())
    navigate("/login")
  }

  if (!user) return null

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="hidden lg:block sticky top-0 z-20 bg-card border-b border-border shadow-sm"
    >
      <div className="px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">

        {/* Left space */}
        <div className="hidden sm:flex flex-1" />

        {/* Right Controls */}
        <div className="flex items-center gap-3 sm:gap-4">

          {/* User Info (Hide on small screens) */}
          <div className="hidden sm:block text-right">
            <p className="font-semibold text-foreground">{user.name}</p>
            <p className="text-xs text-muted-foreground capitalize">
              {user.role}
            </p>
          </div>

          {/* Avatar */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/profile")}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold"
          >
            {user.name.charAt(0)}
          </motion.button>

          {/* Logout */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-error/10 text-error text-sm sm:text-base font-medium hover:bg-error/20 transition-colors"
          >
            Logout
          </motion.button>
        </div>
      </div>
    </motion.header>
  )
}

export default Header
