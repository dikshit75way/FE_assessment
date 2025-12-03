"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { Appointment, Staff, Service } from "../../types/types"


interface AppointmentCardProps {
  appointment: Appointment
  staff?: Staff
  service?: Service
  onCancel?: (id: string) => void
  onReschedule?: (id: string) => void
  isUpcoming?: boolean
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  staff,
  service,
  onCancel,
  onReschedule,
  isUpcoming = false,
}) => {
  const [showActions, setShowActions] = useState(false)

  const getStatusColor = () => {
    switch (appointment.status) {
      case "scheduled":
        return "bg-info/10 text-info border-info/20"
      case "completed":
        return "bg-success/10 text-success border-success/20"
      case "cancelled":
        return "bg-error/10 text-error border-error/20"
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20"
    }
  }

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-foreground">{service?.name}</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor()}`}>
              {appointment.status}
            </span>
          </div>
          {staff && <p className="text-sm text-muted-foreground">with {staff.name}</p>}
        </div>
        <button onClick={() => setShowActions(!showActions)} className="text-muted-foreground hover:text-foreground">
          ⋮
        </button>
      </div>

      {/* Appointment Details */}
      <div className="space-y-2 mb-4 pb-4 border-b border-border">
        <div className="flex items-center gap-2 text-foreground">
          <span className="text-lg">📅</span>
          <span>{new Date(appointment.startTime).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2 text-foreground">
          <span className="text-lg">🕐</span>
          <span>
            {new Date(appointment.startTime).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
            {" - "}
            {new Date(appointment.endTime).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
        {service && (
          <div className="flex items-center gap-2 text-foreground">
            <span className="text-lg">💵</span>
            <span>${service.price.toFixed(2)}</span>
          </div>
        )}
      </div>

      {appointment.notes && (
        <div className="mb-4 p-3 rounded-lg bg-muted/20">
          <p className="text-sm text-foreground">
            <span className="font-medium">Notes:</span> {appointment.notes}
          </p>
        </div>
      )}

      {/* Actions */}
      <AnimatePresence>
        {showActions && isUpcoming && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-2 pt-4 border-t border-border"
          >
            {onReschedule && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onReschedule(appointment.id)}
                className="w-full py-2 rounded-lg bg-accent text-primaruy font-medium hover:bg-accent/10 transition-colors"
              >
                Reschedule
              </motion.button>
            )}
            {onCancel && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onCancel(appointment.id)}
                className="w-full py-2 rounded-lg bg-error/10 text-error font-medium hover:bg-error/20 transition-colors"
              >
                Cancel
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default AppointmentCard
