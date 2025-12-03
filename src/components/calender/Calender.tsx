"use client"

import type React from "react"
import { motion } from "framer-motion"
// import { useCalendar } from "../../hooks/useCalendar"
import { useCalendar } from "../../hooks/useCalender"

interface CalendarProps {
  onDateSelect: (date: Date) => void
  selectedDate?: Date | null
}

const Calendar: React.FC<CalendarProps> = ({ onDateSelect, selectedDate }) => {
  const { currentDate, days, goToPreviousMonth, goToNextMonth, selectDate } = useCalendar(selectedDate)

  const handleDateClick = (date: Date) => {
    selectDate(date)
    onDateSelect(date)
  }

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-card rounded-lg border border-border p-6 shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">{monthName}</h3>
        <div className="flex gap-2">
          <button
            onClick={goToPreviousMonth}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Previous month"
          >
            ←
          </button>
          <button
            onClick={goToNextMonth}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Next month"
          >
            →
          </button>
        </div>
      </div>

      {/* Week Days */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => (
          <motion.button
            key={`${day.date.getTime()}-${index}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleDateClick(day.date)}
            disabled={!day.isCurrentMonth}
            className={`
              py-2 rounded-lg font-medium text-sm transition-all
              ${!day.isCurrentMonth ? "text-muted opacity-40" : "cursor-pointer"}
              ${day.isToday ? "bg-primary text-primary-foreground font-bold" : ""}
              ${day.isSelected && day.isCurrentMonth ? "bg-accent text-accent-foreground border-2 border-primary" : ""}
              ${!day.isSelected && day.isCurrentMonth ? "hover:bg-muted text-foreground" : ""}
            `}
          >
            {day.day}
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

export default Calendar
