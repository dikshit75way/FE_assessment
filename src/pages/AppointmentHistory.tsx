"use client"

import type React from "react"
import { useState, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { motion } from "framer-motion"
import { useAppointments } from "../hooks/useAppointtment"
import { showNotification } from "../store/slices/uiSlice"
import AppointmentCard from "../components/appointments/AppointmentCardP.tsx"
import AppointmentFilters from "../components/appointments/AppointmentFilters.tsx"
import RescheduleModal from "../components/appointments/RescheduleModal.tsx"


const AppointmentHistory: React.FC = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { appointments, cancelAppointment, rescheduleAppointment } = useAppointments()

  const [statusFilter, setStatusFilter] = useState("all")
  const [rescheduleModalOpen, setRescheduleModalOpen] = useState(false)
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null)
  const [isRescheduling, setIsRescheduling] = useState(false)

  // Mock staff and services data
  const mockStaffMap: Record<string, any> = {
    staff_1: {
      id: "staff_1",
      name: "Dr. Sarah Johnson",
      specialization: "General Practitioner",
    },
    staff_2: {
      id: "staff_2",
      name: "Dr. James Lee",
      specialization: "Cardiologist",
    },
  }

  const mockServiceMap: Record<string, any> = {
    service_1: { id: "service_1", name: "Consultation", price: 50 },
    service_2: { id: "service_2", name: "Full Treatment", price: 120 },
    service_3: { id: "service_3", name: "Follow-up", price: 40 },
  }

  // Filter and separate appointments
  const { upcoming, completed, cancelled } = useMemo(() => {
    const now = new Date()
    const upcoming: typeof appointments = []
    const completed: typeof appointments = []
    const cancelled: typeof appointments = []

    appointments.forEach((apt) => {
      if (apt.status === "cancelled") {
        cancelled.push(apt)
      } else if (new Date(apt.startTime) > now && apt.status === "scheduled") {
        upcoming.push(apt)
      } else {
        completed.push(apt)
      }
    })

    return { upcoming, completed, cancelled }
  }, [appointments])

  const filteredAppointments =
    statusFilter === "all"
      ? [...upcoming, ...completed, ...cancelled]
      : statusFilter === "scheduled"
        ? upcoming
        : statusFilter === "completed"
          ? completed
          : cancelled

  const handleCancel = async (appointmentId: string) => {
    try {
      await cancelAppointment(appointmentId)
      dispatch(
        showNotification({
          type: "success",
          message: "Appointment cancelled successfully",
        }),
      )
    } catch (error) {
      dispatch(
        showNotification({
          type: "error",
          message: "Failed to cancel appointment",
        }),
      )
    }
  }

  const handleReschedule = (appointmentId: string) => {
    setSelectedAppointmentId(appointmentId)
    setRescheduleModalOpen(true)
  }

  const handleRescheduleConfirm = async (date: Date, time: string) => {
    if (!selectedAppointmentId) return
    setIsRescheduling(true)
    try {
      await rescheduleAppointment(selectedAppointmentId, date, time)
      dispatch(
        showNotification({
          type: "success",
          message: "Appointment rescheduled successfully",
        }),
      )
      setRescheduleModalOpen(false)
      setSelectedAppointmentId(null)
    } catch (error) {
      dispatch(
        showNotification({
          type: "error",
          message: "Failed to reschedule appointment",
        }),
      )
    } finally {
      setIsRescheduling(false)
    }
  }

  return (
  
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">My Appointments</h1>
                <p className="text-muted-foreground mt-1">{filteredAppointments.length} total appointments</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/book-appointment")}
                className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
              >
                Book New
              </motion.button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Filters */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <AppointmentFilters statusFilter={statusFilter} onStatusChange={setStatusFilter} />
          </motion.div>

          {/* Appointments Grid */}
          {filteredAppointments.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-4">No appointments found</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => navigate("/book-appointment")}
                className="inline-block px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
              >
                Book your first appointment
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredAppointments.map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  staff={mockStaffMap[appointment.staffId]}
                  service={mockServiceMap[appointment.serviceId]}
                  isUpcoming={appointment.status === "scheduled"}
                  onCancel={() => handleCancel(appointment.id)}
                  onReschedule={() => handleReschedule(appointment.id)}
                />
              ))}
            </motion.div>
          )}
        </div>

        {/* Reschedule Modal */}
        <RescheduleModal
          isOpen={rescheduleModalOpen}
          onClose={() => {
            setRescheduleModalOpen(false)
            setSelectedAppointmentId(null)
          }}
          onConfirm={handleRescheduleConfirm}
          isLoading={isRescheduling}
        />
      </div>
    
  )
}

export default AppointmentHistory
