"use client"

import type React from "react"
import { motion } from "framer-motion"
import type { User } from "../../types/types"

interface ProfileHeaderProps {
  user: User
  onEditClick?: () => void
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ user, onEditClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-primary to-accent rounded-lg p-8 text-primary-foreground shadow-lg"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-primary-foreground/20 flex items-center justify-center text-4xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-3xl font-bold">{user.name}</h1>
            <p className="text-primary-foreground/80 capitalize">{user.role}</p>
            <p className="text-sm text-primary-foreground/70 mt-1">{user.email}</p>
            <p className="text-sm text-primary-foreground/70">{user.phone}</p>
          </div>
        </div>
        {onEditClick && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onEditClick}
            className="px-6 py-2 rounded-lg bg-primary-foreground/20 hover:bg-primary-foreground/30 font-medium  transition-colors"
          >
            Edit Profile
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}

export default ProfileHeader
