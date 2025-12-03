"use client"

import type React from "react"
import { motion } from "framer-motion"

interface StatCardProps {
  icon: string
  label: string
  value: string | number
  trend?: { value: number; isPositive: boolean }
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, trend }) => {
  return (
    <motion.div whileHover={{ y: -5 }} className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{icon}</div>
        {trend && (
          <div
            className={`px-2 py-1 rounded text-xs font-medium ${
              trend.isPositive ? "bg-success/10 text-success" : "bg-error/10 text-error"
            }`}
          >
            {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
          </div>
        )}
      </div>
      <p className="text-muted-foreground text-sm mb-1">{label}</p>
      <p className="text-3xl font-bold text-foreground">{value}</p>
    </motion.div>
  )
}

export default StatCard
