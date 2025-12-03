"use client"

import { useDispatch, useSelector } from "react-redux"
import { useCallback } from "react"
import type { RootState, AppDispatch } from "../store"
import type { Appointment } from "../types/types"
import {
  setAppointmentsStart,
  setAppointmentsSuccess,
  setAppointmentsError,
  updateAppointment,
  deleteAppointment as deleteApt,
} from "../store/slices/appointmentSlice"
import { validators } from "../utils/validators"

export const useAppointments = () => {
  const dispatch = useDispatch<AppDispatch>()
  const state = useSelector((state: RootState) => state.appointments)

  const fetchAppointments = useCallback(async () => {
    dispatch(setAppointmentsStart())
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      dispatch(setAppointmentsSuccess([]))
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to fetch"
      dispatch(setAppointmentsError(errorMessage))
    }
  }, [dispatch])

  const addAppointment = useCallback(
    (appointment: Appointment) => {
      const { isValid, errors } = validators.appointment(appointment)
      if (!isValid) {
        console.error("Appointment validation failed:", errors)
        return { success: false, errors }
      }

      dispatch(setAppointmentsSuccess([...state.appointments, appointment]))
      return { success: true }
    },
    [dispatch, state.appointments],
  )

  const cancelAppointment = useCallback(
    async (appointmentId: string) => {
      try {
        const appointment = state.appointments.find((a) => a.id === appointmentId)
        if (appointment) {
          dispatch(
            updateAppointment({
              ...appointment,
              status: "cancelled",
            }),
          )
        }
      } catch (error) {
        console.error("Failed to cancel appointment:", error)
      }
    },
    [dispatch, state.appointments],
  )

  const rescheduleAppointment = useCallback(
    async (appointmentId: string, newDate: Date, newTime: string) => {
      try {
        const appointment = state.appointments.find((a) => a.id === appointmentId)
        if (appointment) {
          const [hours, minutes] = newTime.split(":").map(Number)
          const startTime = new Date(newDate)
          startTime.setHours(hours, minutes)

          const duration = (appointment.endTime.getTime() - appointment.startTime.getTime()) / 60000
          const endTime = new Date(startTime)
          endTime.setMinutes(endTime.getMinutes() + duration)

          const updatedAppointment = { ...appointment, startTime, endTime }

          const { isValid, errors } = validators.appointment(updatedAppointment)
          if (!isValid) {
            console.error("Reschedule validation failed:", errors)
            return { success: false, errors }
          }

          dispatch(updateAppointment(updatedAppointment))
          return { success: true }
        }
      } catch (error) {
        console.error("Failed to reschedule appointment:", error)
        return { success: false, errors: [error instanceof Error ? error.message : "Unknown error"] }
      }
    },
    [dispatch, state.appointments],
  )

  const deleteAppointmentById = useCallback(
    (appointmentId: string) => {
      dispatch(deleteApt(appointmentId))
    },
    [dispatch],
  )

  return {
    ...state,
    fetchAppointments,
    addAppointment,
    cancelAppointment,
    rescheduleAppointment,
    deleteAppointment: deleteAppointmentById,
  }
}
