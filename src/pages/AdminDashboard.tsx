"use client"

import type React from "react"
import { motion } from "framer-motion"
import StatCard from "../components/dashboard/StatCard"

const AdminDashboard: React.FC = () => {
  return (
 
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">System overview and management</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 py-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard icon="👥" label="Total Staff" value={12} trend={{ value: 8, isPositive: true }} />
              <StatCard icon="👤" label="Total Clients" value={428} trend={{ value: 23, isPositive: true }} />
              <StatCard icon="📅" label="This Month Appointments" value={156} trend={{ value: 12, isPositive: true }} />
              <StatCard
                icon="💰"
                label="Revenue (This Month)"
                value="$12,540"
                trend={{ value: 18, isPositive: true }}
              />
            </div>

            {/* Management Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* System Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-lg border border-border p-6 shadow-sm"
              >
                <h2 className="text-xl font-semibold text-foreground mb-6">System Status</h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-foreground">Database</span>
                    <span className="px-3 py-1 rounded-full text-xs bg-success/10 text-success font-medium">
                      Healthy
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-foreground">API Server</span>
                    <span className="px-3 py-1 rounded-full text-xs bg-success/10 text-success font-medium">
                      Running
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-foreground">Backup</span>
                    <span className="px-3 py-1 rounded-full text-xs bg-warning/10 text-warning font-medium">
                      Pending
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card rounded-lg border border-border p-6 shadow-sm"
              >
                <h2 className="text-xl font-semibold text-foreground mb-6">Recent Activity</h2>
                <div className="space-y-3 text-sm">
                  <p className="text-foreground">
                    <span className="font-medium">New staff added:</span> Dr. Michael Smith
                  </p>
                  <p className="text-foreground">
                    <span className="font-medium">Service updated:</span> Consultation pricing
                  </p>
                  <p className="text-foreground">
                    <span className="font-medium">Client registered:</span> Jane Smith
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

  )
}

export default AdminDashboard
