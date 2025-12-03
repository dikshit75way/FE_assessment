import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { Appointment } from "../../types/types"

interface AppointmentState {
  appointments: Appointment[]
  selectedAppointment: Appointment | null
  isLoading: boolean
  error: string | null
  filters: {
    status?: string
    staffId?: string
    dateRange?: { start: Date; end: Date }
  }
}

// Initialize state from localStorage if available
const initialState: AppointmentState = {
  appointments: typeof window !== "undefined" && localStorage.getItem("appointments")
    ? JSON.parse(localStorage.getItem("appointments")!)
    : [],
  selectedAppointment: null,
  isLoading: false,
  error: null,
  filters: typeof window !== "undefined" && localStorage.getItem("appointment_filters")
    ? JSON.parse(localStorage.getItem("appointment_filters")!)
    : {},
}

const appointmentSlice = createSlice({
  name: "appointments",
  initialState,
  reducers: {
    setAppointmentsStart: (state) => {
      state.isLoading = true
      state.error = null
    },
    setAppointmentsSuccess: (state, action: PayloadAction<Appointment[]>) => {
      state.appointments = action.payload
      state.isLoading = false
      localStorage.setItem("appointments", JSON.stringify(state.appointments))
    },
    setAppointmentsError: (state, action: PayloadAction<string>) => {
      state.error = action.payload
      state.isLoading = false
    },
    addAppointment: (state, action: PayloadAction<Appointment>) => {
      state.appointments.push(action.payload)
      localStorage.setItem("appointments", JSON.stringify(state.appointments))
    },
    updateAppointment: (state, action: PayloadAction<Appointment>) => {
      const index = state.appointments.findIndex((apt) => apt.id === action.payload.id)
      if (index !== -1) {
        state.appointments[index] = action.payload
        localStorage.setItem("appointments", JSON.stringify(state.appointments))
      }
    },
    deleteAppointment: (state, action: PayloadAction<string>) => {
      state.appointments = state.appointments.filter((apt) => apt.id !== action.payload)
      localStorage.setItem("appointments", JSON.stringify(state.appointments))
    },
    setSelectedAppointment: (state, action: PayloadAction<Appointment | null>) => {
      state.selectedAppointment = action.payload
    },
    setFilters: (state, action: PayloadAction<AppointmentState["filters"]>) => {
      state.filters = action.payload
      localStorage.setItem("appointment_filters", JSON.stringify(state.filters))
    },
  },
})

export const {
  setAppointmentsStart,
  setAppointmentsSuccess,
  setAppointmentsError,
  addAppointment,
  updateAppointment,
  deleteAppointment,
  setSelectedAppointment,
  setFilters,
} = appointmentSlice.actions

export default appointmentSlice.reducer
