import type { Appointment } from "../types/types"

export const validators = {
  email: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },

  phone: (phone: string): boolean => {
    const phoneRegex = /^\+?[\d\s\-()]{10,}$/
    return phoneRegex.test(phone)
  },

  password: (password: string): { isValid: boolean; errors: string[] } => {
    const errors: string[] = []

    if (password.length < 8) {
      errors.push("Password must be at least 8 characters")
    }
    if (!/[A-Z]/.test(password)) {
      errors.push("Password must contain uppercase letter")
    }
    if (!/[0-9]/.test(password)) {
      errors.push("Password must contain number")
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  },

  appointment: (appointment: Appointment): { isValid: boolean; errors: string[] } => {
    const errors: string[] = []

    // 1️⃣ Check startTime < endTime
    const startDateTime = new Date(`${appointment.createdAt}T${appointment.startTime}`)
    const endDateTime = new Date(`${appointment.createdAt}T${appointment.endTime}`)
    const now = new Date()

    console.log("we are hitting validation before the booking or not ")
    if (startDateTime >= endDateTime) {
      errors.push("Start time must be before end time")
    }

    // 2️⃣ Check appointment is not in the past
    if (startDateTime < now) {
      console.log("checking the mejor concern")
      errors.push("Appointment cannot be in the past")
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  },
}
