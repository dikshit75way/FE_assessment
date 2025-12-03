"use client"

import type React from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { motion } from "framer-motion"
import Calendar from "../components/calender/Calender"
import TimeSlots from "../components/calender/TimeSlots"
import ServiceSelector from "../components/booking/ServiceSelectorProps"
import StaffSelector from "../components/booking/StaffSelector"
import { addAppointment } from "../store/slices/appointmentSlice"
import { showNotification } from "../store/slices/uiSlice"
import type { RootState } from "../store"
import type { Appointment, Service, Staff } from "../types/types"

import { sendBookingEmail } from "../utils/sendBookingEmail"

const BookAppointment: React.FC = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector((state: RootState) => state.auth)

  // Form state
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
  const [selectedStaffId, setSelectedStaffId] = useState<string | null>(null)
  const [notes, setNotes] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  // Mock data
  const mockServices: Service[] = [
    {
      id: "service_1",
      name: "Consultation",
      description: "Initial consultation with specialist",
      duration: 30,
      price: 50,
      category: "consultation",
    },
    {
      id: "service_2",
      name: "Full Treatment",
      description: "Complete treatment session",
      duration: 60,
      price: 120,
      category: "treatment",
    },
    {
      id: "service_3",
      name: "Follow-up",
      description: "Follow-up appointment",
      duration: 30,
      price: 40,
      category: "follow-up",
    },
  ]

  const mockStaff: Staff[] = [
    {
      id: "staff_1",
      name: "Dr. Sarah Johnson",
      email: "sarah@clinic.com",
      phone: "+1234567890",
      role: "staff",
      specialization: "General Practitioner",
      bio: "Experienced GP with 10+ years in practice",
      averageRating: 4.8,
      totalReviews: 127,
      workingHours: { Monday: { start: "09:00", end: "17:00", isAvailable: true } },
      createdAt: new Date(),
    },
    {
      id: "staff_2",
      name: "Dr. James Lee",
      email: "james@clinic.com",
      phone: "+1234567891",
      role: "staff",
      specialization: "Specialist",
      bio: "Specialist in complex cases",
      averageRating: 4.9,
      totalReviews: 98,
      workingHours: { Monday: { start: "10:00", end: "18:00", isAvailable: true } },
      createdAt: new Date(),
    },
  ]

  const handleBooking = async () => {
  if (!selectedDate || !selectedTime || !selectedServiceId || !selectedStaffId || !user) {
    dispatch(
      showNotification({
        type: "error",
        message: "Please complete all fields",
      })
    )
    return
  }

  setIsLoading(true)
  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const [hours, minutes] = selectedTime.split(":").map(Number)
    const appointmentDate = new Date(selectedDate)
    appointmentDate.setHours(hours, minutes)

    const service = mockServices.find((s) => s.id === selectedServiceId)
    const staff = mockStaff.find((s) => s.id === selectedStaffId)

    const endTime = new Date(appointmentDate)
    endTime.setMinutes(endTime.getMinutes() + (service?.duration || 30))

    const appointment: Appointment = {
      id: `apt_${Date.now()}`,
      clientId: user.id,
      staffId: selectedStaffId,
      serviceId: selectedServiceId,
      startTime: appointmentDate,
      endTime,
      status: "scheduled",
      notes,
      reminderSent: false,
      createdAt: new Date(),
      
    }

    // Save appointment in Redux
    dispatch(addAppointment(appointment))

    // Show success message
    dispatch(
      showNotification({
        type: "success",
        message: "Appointment booked successfully!",
      })
    )

    // ------------------------------
    // ⭐ SEND BOOKING CONFIRMATION EMAIL
    // ------------------------------
    await sendBookingEmail({
      name: user.name,
      email: user.email,
      date: appointmentDate.toLocaleDateString(),
      time: selectedTime,
      service: service?.name as string,
      doctor: staff?.name as string
    })

    // Redirect
    setTimeout(() => navigate("/appointments"), 500)
  } catch (error) {
    dispatch(
      showNotification({
        type: "error",
        message: "Failed to book appointment",
      })
    )
  } finally {
    setIsLoading(false)
  }
}


  return (
  
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-border bg-card/70 backdrop-blur-md"
>
          <div className="max-w-6xl mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-foreground">Book an Appointment</h1>
            <p className="text-muted-foreground mt-1">Select a service, staff member, date, and time</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Calendar & Time */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <Calendar onDateSelect={setSelectedDate} selectedDate={selectedDate} />
              <TimeSlots selectedDate={selectedDate} onSlotSelect={setSelectedTime} selectedSlot={selectedTime} />
            </motion.div>

            {/* Right Column - Services & Staff */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Services */}
              <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-foreground mb-4">Select Service</h2>
                <ServiceSelector
                  services={mockServices}
                  selectedServiceId={selectedServiceId}
                  onServiceSelect={setSelectedServiceId}
                />
              </div>

              {/* Staff */}
              <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-foreground mb-4">Select Staff</h2>
                <StaffSelector staff={mockStaff} selectedStaffId={selectedStaffId} onStaffSelect={setSelectedStaffId} />
              </div>

              {/* Notes */}
              <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
                <label className="block text-sm font-medium text-foreground mb-3">Additional Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any specific requests or information for the staff..."
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  rows={4}
                />
              </div>

              {/* Summary & Submit */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-primary to-primary/80 rounded-lg p-6 text-primary-foreground shadow-lg"
              >
                <div className="space-y-3 mb-6">
                  {selectedDate && (
                    <p>
                      <span className="font-medium">Date:</span> {selectedDate.toLocaleDateString()}
                    </p>
                  )}
                  {selectedTime && (
                    <p>
                      <span className="font-medium">Time:</span> {selectedTime}
                    </p>
                  )}
                  {selectedServiceId && (
                    <p>
                      <span className="font-medium">Service:</span>{" "}
                      {mockServices.find((s) => s.id === selectedServiceId)?.name}
                    </p>
                  )}
                  {selectedStaffId && (
                    <p>
                      <span className="font-medium">Staff:</span>{" "}
                      {mockStaff.find((s) => s.id === selectedStaffId)?.name}
                    </p>
                  )}
                </div>

                <button
                  onClick={handleBooking}
                  disabled={isLoading || !selectedDate || !selectedTime || !selectedServiceId || !selectedStaffId}
                  className="w-full py-3 rounded-lg bg-primary-foreground text-primary font-semibold hover:bg-opacity-90 disabled:opacity-50 transition-all"
                >
                  {isLoading ? "Booking..." : "Confirm Booking"}
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
   
  )
}

export default BookAppointment
