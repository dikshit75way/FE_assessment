"use client"

import type React from "react"
import { motion } from "framer-motion"
import type { Staff } from "../../types/types"

interface StaffSelectorProps {
  staff: Staff[]
  selectedStaffId?: string | null
  onStaffSelect: (staffId: string) => void
}

const StaffSelector: React.FC<StaffSelectorProps> = ({ staff, selectedStaffId, onStaffSelect }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-2 gap-4">
      {staff.map((member) => (
        <motion.button
          key={member.id}
          variants={itemVariants}
          onClick={() => onStaffSelect(member.id)}
          whileHover={{ scale: 1.02 }}
          className={`
            p-4 rounded-lg border-2 transition-all text-center
            ${
              selectedStaffId === member.id
                ? "border-primary bg-primary/10"
                : "border-border bg-card hover:border-primary/50"
            }
          `}
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-2 flex items-center justify-center text-white font-bold">
            {member.name.charAt(0)}
          </div>
          <h4 className="font-semibold text-foreground text-sm">{member.name}</h4>
          <p className="text-xs text-muted-foreground mb-2">{member.specialization}</p>
          <div className="flex items-center justify-center gap-1 text-xs">
            <span>⭐ {member.averageRating.toFixed(1)}</span>
            <span className="text-muted-foreground">({member.totalReviews})</span>
          </div>
        </motion.button>
      ))}
    </motion.div>
  )
}

export default StaffSelector
