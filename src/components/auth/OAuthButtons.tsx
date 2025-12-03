"use client"

import type React from "react"
import { motion } from "framer-motion"
import { Github, Chrome, Linkedin } from "lucide-react" // <— updated

const OAuthButtons: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const providers = [
    { name: "Google", icon: <Chrome className="w-5 h-5 text-red-500" />, color: "hover:bg-red-50 dark:hover:bg-red-950" },
    { name: "GitHub", icon: <Github className="w-5 h-5 text-gray-800 dark:text-gray-200" />, color: "hover:bg-gray-100 dark:hover:bg-gray-900" },
    { name: "LinkedIn", icon: <Linkedin className="w-5 h-5 text-blue-600" />, color: "hover:bg-blue-50 dark:hover:bg-blue-950" },
  ]

  const handleOAuthClick = (provider: string) => {
    console.log(`[Mock OAuth] Initiating ${provider} login...`)
    alert(`Mock OAuth: ${provider} login flow would start here`)
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-3">
      <p className="text-center text-sm text-muted-foreground mb-4">Or continue with</p>

      <div className="grid grid-cols-3 gap-3">
        {providers.map((provider) => (
          <motion.button
            key={provider.name}
            variants={itemVariants}
            onClick={() => handleOAuthClick(provider.name)}
            className={`flex flex-col items-center py-2 px-3 rounded-lg border border-border bg-card text-foreground font-medium transition-all ${provider.color}`}
            aria-label={`Sign in with ${provider.name}`}
          >
            {provider.icon}
            <p className="text-xs mt-1">{provider.name}</p>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

export default OAuthButtons
