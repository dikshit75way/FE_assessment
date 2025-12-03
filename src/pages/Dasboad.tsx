"use client"

import type React from "react"
import { motion } from "framer-motion"
import StatCard from "../components/dashboard/StatCard.tsx"

const Dashboard: React.FC = () => {
  return (
    
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back! Here's your overview.</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 py-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard icon="📅" label="Today's Appointments" value={5} trend={{ value: 10, isPositive: true }} />
              <StatCard icon="✅" label="Completed" value={23} trend={{ value: 5, isPositive: true }} />
              <StatCard icon="⏳" label="Pending" value={8} trend={{ value: 2, isPositive: false }} />
              <StatCard icon="👥" label="Total Patients" value={156} trend={{ value: 15, isPositive: true }} />
            </div>

            {/* Recent Appointments */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-lg border border-border p-6 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-foreground mb-6">Recent Appointments</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border">
                    <tr className="text-left text-muted-foreground">
                      <th className="pb-3 font-medium">Patient</th>
                      <th className="pb-3 font-medium">Time</th>
                      <th className="pb-3 font-medium">Service</th>
                      <th className="pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[1, 2, 3].map((i) => (
                      <tr key={i} className="text-foreground">
                        <td className="py-3">John Doe</td>
                        <td className="py-3">10:00 AM</td>
                        <td className="py-3">Consultation</td>
                        <td className="py-3">
                          <span className="px-3 py-1 rounded-full text-xs bg-success/10 text-success font-medium">
                            Completed
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    
  )
}

export default Dashboard
