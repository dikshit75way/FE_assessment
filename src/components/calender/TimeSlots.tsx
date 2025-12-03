"use client"

import type React from "react"
import { motion } from "framer-motion"
import SkeletonLoader from "../common/SkeletonLoader.tsx"

interface TimeSlotsProps {
  staffId?: string
  selectedDate?: Date | null
  onSlotSelect: (slot: string) => void
  selectedSlot?: string | null
  isLoading?: boolean
}

const TimeSlots: React.FC<TimeSlotsProps> = ({ selectedDate, onSlotSelect, selectedSlot, isLoading = false }) => {
  const generateTimeSlots = (): string[] => {
    const slots: string[] = []
    const startHour = 8 // 8 AM
    const endHour = 18 // 6 PM
    const interval = 30 // 30 minute intervals

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += interval) {
        const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
        if (Math.random() > 0.3) {
          slots.push(time)
        }
      }
    }
    return slots
  }

  const slots = generateTimeSlots()

  const isPastSlot = (slot: string): boolean => {
    if (!selectedDate) return false
    const [hours, minutes] = slot.split(":").map(Number)
    const slotDate = new Date(selectedDate)
    slotDate.setHours(hours, minutes, 0, 0)

    const now = new Date()
    return slotDate < now
  }

  if (isLoading) {
    return (
      <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">Available Times</h3>
        <div className="grid grid-cols-3 gap-2">
          <SkeletonLoader count={6} variant="text" height="40px" />
        </div>
      </div>
    )
  }

  if (!selectedDate) {
    return (
      <div className="bg-card rounded-lg border border-border p-6 shadow-sm text-center">
        <p className="text-muted-foreground">Select a date to view available times</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-lg border border-border p-6 shadow-sm"
    >
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Available Times for {selectedDate.toLocaleDateString()}
      </h3>

      <div className="grid grid-cols-3 gap-2 max-h-96 overflow-y-auto">
        {slots.map((slot) => {
          const disabled = isPastSlot(slot)
          return (
            <motion.button
              key={slot}
              whileHover={{ scale: disabled ? 1 : 1.05 }}
              whileTap={{ scale: disabled ? 1 : 0.95 }}
              onClick={() => !disabled && onSlotSelect(slot)}
              disabled={disabled}
              className={`
                py-3 px-2 rounded-lg font-medium text-sm transition-all
                ${
                  disabled
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : selectedSlot === slot
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-muted hover:bg-muted-hover text-foreground border border-border"
                }
              `}
            >
              {slot}
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}

export default TimeSlots
