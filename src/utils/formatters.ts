
import type { Appointment } from "../types/types"

// Validation utilities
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

    if (appointment.startTime >= appointment.endTime) {
      errors.push("Start time must be before end time")
    }

    if (new Date(appointment.startTime) < new Date()) {
      errors.push("Appointment cannot be in the past")
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  },
}
