"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"

import StaffCard from "../components/profile/StaffCard.tsx"
import type { Staff } from "../types/types"


const StaffManagement: React.FC = () => {
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null)

  // Mock staff data
  const mockStaff: Staff[] = [
    {
      id: "staff_1",
      name: "Dr. Sarah Johnson",
      email: "sarah@clinic.com",
      phone: "+1234567890",
      role: "staff",
      specialization: "General Practitioner",
      bio: "Experienced GP with 10+ years in practice. Specialized in family medicine and preventive care.",
      averageRating: 4.8,
      totalReviews: 127,
      workingHours: {
        Monday: { start: "09:00", end: "17:00", isAvailable: true },
        Tuesday: { start: "09:00", end: "17:00", isAvailable: true },
        Wednesday: { start: "10:00", end: "18:00", isAvailable: true },
      },
      createdAt: new Date(),
    },
    {
      id: "staff_2",
      name: "Dr. James Lee",
      email: "james@clinic.com",
      phone: "+1234567891",
      role: "staff",
      specialization: "Cardiologist",
      bio: "Specialist in cardiology with 15+ years of clinical experience.",
      averageRating: 4.9,
      totalReviews: 98,
      workingHours: {
        Monday: { start: "10:00", end: "18:00", isAvailable: true },
        Tuesday: { start: "10:00", end: "18:00", isAvailable: true },
      },
      createdAt: new Date(),
    },
    {
      id: "staff_3",
      name: "Emily Rodriguez",
      email: "emily@clinic.com",
      phone: "+1234567892",
      role: "staff",
      specialization: "Registered Nurse",
      bio: "RN with expertise in patient care and clinical nursing.",
      averageRating: 4.7,
      totalReviews: 85,
      workingHours: {
        Monday: { start: "08:00", end: "16:00", isAvailable: true },
        Wednesday: { start: "08:00", end: "16:00", isAvailable: true },
      },
      createdAt: new Date(),
    },
  ]

  return (

      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-foreground">Staff Management</h1>
            <p className="text-muted-foreground mt-1">Manage clinic staff and their schedules</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Staff Grid */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mockStaff.map((staff) => (
                  <StaffCard key={staff.id} staff={staff} onSelect={() => setSelectedStaff(staff)} />
                ))}
              </div>
            </motion.div>

            {/* Staff Details */}
            {selectedStaff && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
                <div className="bg-card rounded-lg border border-border p-6 shadow-sm sticky top-24">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-foreground">Details</h2>
                    <button
                      onClick={() => setSelectedStaff(null)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">Name</p>
                      <p className="text-foreground font-semibold">{selectedStaff.name}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">Specialization</p>
                      <p className="text-foreground">{selectedStaff.specialization}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">Rating</p>
                      <p className="text-foreground">
                        ⭐ {selectedStaff.averageRating.toFixed(1)} ({selectedStaff.totalReviews} reviews)
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">Email</p>
                      <p className="text-foreground text-sm">{selectedStaff.email}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">Bio</p>
                      <p className="text-foreground text-sm">{selectedStaff.bio}</p>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <p className="text-xs font-medium text-muted-foreground uppercase mb-3">Working Hours</p>
                      <div className="space-y-2">
                        {Object.entries(selectedStaff.workingHours).map(([day, hours]) => (
                          <div key={day} className="flex justify-between text-sm">
                            <span className="text-foreground font-medium">{day}</span>
                            {hours.isAvailable ? (
                              <span className="text-accent">
                                {hours.start} - {hours.end}
                              </span>
                            ) : (
                              <span className="text-muted-foreground">Off</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
 
  )
}

export default StaffManagement
