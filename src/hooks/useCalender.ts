"use client"

import { useState, useCallback, useMemo } from "react"

interface CalendarDay {
  date: Date
  day: number
  isCurrentMonth: boolean
  isToday: boolean
  isSelected: boolean
}

export const useCalendar = (initialDate?: Date | null) => {
  const [currentDate, setCurrentDate] = useState(initialDate || new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const getDaysInMonth = useCallback(
    (date: Date): CalendarDay[] => {
      const year = date.getFullYear()
      const month = date.getMonth()
      const firstDay = new Date(year, month, 1)
      const lastDay = new Date(year, month + 1, 0)
      const prevLastDay = new Date(year, month, 0)

      const daysArray: CalendarDay[] = []
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      // Previous month days
      for (let i = prevLastDay.getDate() - firstDay.getDay() + 1; i <= prevLastDay.getDate(); i++) {
        const d = new Date(year, month - 1, i)
        daysArray.push({
          date: d,
          day: i,
          isCurrentMonth: false,
          isToday: d.getTime() === today.getTime(),
          isSelected: selectedDate ? d.getTime() === selectedDate.getTime() : false,
        })
      }

      // Current month days
      for (let i = 1; i <= lastDay.getDate(); i++) {
        const d = new Date(year, month, i)
        daysArray.push({
          date: d,
          day: i,
          isCurrentMonth: true,
          isToday: d.getTime() === today.getTime(),
          isSelected: selectedDate ? d.getTime() === selectedDate.getTime() : false,
        })
      }

      // Next month days
      for (let i = 1; i <= 42 - daysArray.length; i++) {
        const d = new Date(year, month + 1, i)
        daysArray.push({
          date: d,
          day: i,
          isCurrentMonth: false,
          isToday: d.getTime() === today.getTime(),
          isSelected: selectedDate ? d.getTime() === selectedDate.getTime() : false,
        })
      }

      return daysArray
    },
    [selectedDate],
  )

  const days = useMemo(() => getDaysInMonth(currentDate), [currentDate, getDaysInMonth])

  const goToPreviousMonth = useCallback(() => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }, [currentDate])

  const goToNextMonth = useCallback(() => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }, [currentDate])

  const selectDate = useCallback((date: Date) => {
    setSelectedDate(date)
  }, [])

  return {
    currentDate,
    selectedDate,
    days,
    goToPreviousMonth,
    goToNextMonth,
    selectDate,
    setCurrentDate,
  }
}
