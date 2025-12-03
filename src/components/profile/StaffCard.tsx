"use client"

import type React from "react"
import { motion } from "framer-motion"
import type { Staff } from "../../types/types"

interface StaffCardProps {
  staff: Staff
  onSelect?: (staff: Staff) => void
}

const StaffCard: React.FC<StaffCardProps> = ({ staff, onSelect }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xl font-bold">
          {staff.name.charAt(0)}
        </div>
        <div className="flex items-center gap-1">
          <span className="text-lg">⭐</span>
          <span className="font-semibold text-foreground">{staff.averageRating.toFixed(1)}</span>
          <span className="text-muted-foreground text-sm">({staff.totalReviews})</span>
        </div>
      </div>

      <h3 className="text-lg font-semibold text-foreground">{staff.name}</h3>
      <p className="text-sm text-primary font-medium mb-2">{staff.specialization}</p>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{staff.bio}</p>

      <div className="space-y-2 pt-4 border-t border-border">
        <p className="text-sm text-foreground">
          <span className="font-medium">Email:</span> {staff.email}
        </p>
        <p className="text-sm text-foreground">
          <span className="font-medium">Phone:</span> {staff.phone}
        </p>
      </div>

      {onSelect && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(staff)}
          className="w-full mt-4 py-2 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors"
        >
          View Profile
        </motion.button>
      )}
    </motion.div>
  )
}

export default StaffCard
