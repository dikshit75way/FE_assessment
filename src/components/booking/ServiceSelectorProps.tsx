"use client"

import type React from "react"
import { motion } from "framer-motion"
import type { Service } from "../../types/types"

interface ServiceSelectorProps {
  services: Service[]
  selectedServiceId?: string | null
  onServiceSelect: (serviceId: string) => void
}

const ServiceSelector: React.FC<ServiceSelectorProps> = ({ services, selectedServiceId, onServiceSelect }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-2">
      {services.map((service) => (
        <motion.button
          key={service.id}
          variants={itemVariants}
          onClick={() => onServiceSelect(service.id)}
          className={`
            w-full p-4 rounded-lg border-2 transition-all text-left
            ${
              selectedServiceId === service.id
                ? "border-primary bg-primary/10"
                : "border-border bg-card hover:border-primary/50"
            }
          `}
        >
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-semibold text-foreground">{service.name}</h4>
              <p className="text-sm text-muted-foreground">{service.description}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-primary">${service.price.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground">{service.duration} min</p>
            </div>
          </div>
        </motion.button>
      ))}
    </motion.div>
  )
}

export default ServiceSelector
