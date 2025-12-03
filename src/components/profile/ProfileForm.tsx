"use client"

import type React from "react"
import { useForm, Controller } from "react-hook-form"
import { motion } from "framer-motion"
import type { User } from "../../types/types"

interface ProfileFormProps {
  user: User
  onSubmit: (data: Partial<User>) => Promise<void>
  isLoading?: boolean
}

const ProfileForm: React.FC<ProfileFormProps> = ({ user, onSubmit, isLoading = false }) => {
  const { control, handleSubmit } = useForm<Partial<User>>({
    defaultValues: {
      name: user.name,
      email: user.email,
      phone: user.phone,
    },
  })

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Name</label>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              type="text"
              className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          )}
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Email</label>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              type="email"
              className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          )}
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              type="tel"
              className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          )}
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={isLoading}
        className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 disabled:opacity-50 transition-colors"
      >
        {isLoading ? "Saving..." : "Save Changes"}
      </motion.button>
    </motion.form>
  )
}

export default ProfileForm
