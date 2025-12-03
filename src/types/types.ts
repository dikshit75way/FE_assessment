// Core TypeScript types for the entire application
export type UserRole = "admin" | "staff" | "client"

export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: UserRole
  avatar?: string
  createdAt: Date | string
}

export interface Staff extends User {
  specialization: string
  bio: string
  averageRating: number
  totalReviews: number
  workingHours: {
    [day: string]: { start: string; end: string; isAvailable: boolean }
  }
}

export interface Appointment {

  id: string
  clientId: string
  staffId: string
  serviceId: string
  startTime: Date
  endTime: Date
  status: "scheduled" | "completed" | "cancelled" | "no-show"
  notes?: string
  reminderSent: boolean
  createdAt: Date 
}

export interface Service {
  id: string
  name: string
  description: string
  duration: number // in minutes
  price: number
  category: string
}

export interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

export interface NotificationPreference {
  emailReminder: boolean
  smsReminder: boolean
  reminderTimeBefore: number // in minutes
}

export interface TimeSlot {
  id: string
  staffId: string
  date: Date
  startTime: string
  endTime: string
  isAvailable: boolean
  appointmentId?: string
}
