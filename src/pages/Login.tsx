"use client"

import type React from "react"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import LoginForm from "../components/auth/LoginForm.tsx"
import OAuthButtons from "../components/auth/OAuthButtons"
import { motion } from "framer-motion"

const Login: React.FC = () => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/")
    }
  }, [isAuthenticated, navigate])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-card flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">AppointmentHub</h1>
          <p className="text-muted-foreground">Schedule appointments with ease</p>
        </motion.div>

        {/* Login Card */}
        <div className="bg-card rounded-2xl shadow-xl p-8 border border-border">
          <LoginForm />

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-card text-muted-foreground">or</span>
            </div>
          </div>

          {/* OAuth Buttons */}
          <OAuthButtons />

          {/* Footer */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            Demo credentials: Use any email with 'admin', 'staff', or 'client' prefix
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
