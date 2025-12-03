"use client"

import type React from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useForm, Controller } from "react-hook-form"
import { useAuth } from "../../hooks/useAuth"
import { motion } from "framer-motion"

interface LoginFormData {
  email: string
  password: string
}

const LoginForm: React.FC = () => {
  const navigate = useNavigate()
  const { login, isLoading, error } = useAuth()
  const { control, handleSubmit } = useForm<LoginFormData>({
    defaultValues: { email: "", password: "" },
  })
  const [selectedRole, setSelectedRole] = useState<"admin" | "staff" | "client">("client")

  const onSubmit = async (data: LoginFormData) => {
    try {
      // Add role identifier to email for mock login
   const emailWithRole = `${selectedRole}@${data.email || "user"}.local`


      await login(emailWithRole, data.password)
      navigate(
        selectedRole === "admin" ? "/admin" : selectedRole === "staff" ? "/staff/dashboard" : "/book-appointment",
      )
    } catch (error) {
      console.error("Login failed:", error)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-md"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Role Selection */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Select Role</label>
          <div className="grid grid-cols-3 gap-2">
            {(["client", "staff", "admin"] as const).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setSelectedRole(role)}
                className={`py-2 px-3 rounded-lg font-medium transition-all ${
                  selectedRole === role
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-card text-foreground border border-border hover:bg-muted"
                }`}
              >
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Email Input - Uncontrolled example */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Email</label>
          <Controller
            name="email"
            control={control}
            rules={{
              required: "Email is required",
             minLength: { value: 3, message: "Enter at least 3 characters" },
            }}
            render={({ field, fieldState: { error: fieldError } }) => (
              <div>
                <input
                  {...field}
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {fieldError && <p className="text-error text-sm mt-1">{fieldError.message}</p>}
              </div>
            )}
          />
        </div>

        {/* Password Input */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Password</label>
          <Controller
            name="password"
            control={control}
            rules={{
              required: "Password is required",
              minLength: { value: 6, message: "Password must be at least 6 characters" },
            }}
            render={({ field, fieldState: { error: fieldError } }) => (
              <div>
                <input
                  {...field}
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {fieldError && <p className="text-error text-sm mt-1">{fieldError.message}</p>}
              </div>
            )}
          />
        </div>

        {error && <div className="p-3 rounded-lg bg-error/10 text-error border border-error/20">{error}</div>}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary-dark disabled:opacity-50 transition-colors"
        >
          {isLoading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </motion.div>
  )
}

export default LoginForm
