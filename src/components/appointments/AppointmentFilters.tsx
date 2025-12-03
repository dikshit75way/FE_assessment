"use client"

import type React from "react"
import { motion } from "framer-motion"

interface AppointmentFiltersProps {
  statusFilter: string
  onStatusChange: (status: string) => void
}

const AppointmentFilters: React.FC<AppointmentFiltersProps> = ({ statusFilter, onStatusChange }) => {
  const statuses = ["all", "scheduled", "completed", "cancelled"]

  return (
    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2 flex-wrap">
      {statuses.map((status) => (
        <motion.button
          key={status}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onStatusChange(status)}
          className={`
            px-4 py-2 rounded-lg font-medium transition-all capitalize
            ${
              statusFilter === status
                ? "bg-primary text-primary-foreground shadow-lg"
                : "bg-card text-foreground border border-border hover:bg-muted"
            }
          `}
        >
          {status}
        </motion.button>
      ))}
    </motion.div>
  )
}

export default AppointmentFilters
