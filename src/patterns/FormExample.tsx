"use client"

import type React from "react"
import { useFormState } from "../hooks/useFormState"
import { motion } from "framer-motion"

interface FormData {
  name: string
  email: string
  message: string
}

const FormExample: React.FC = () => {
  const form = useFormState<FormData>({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", form.values)
    form.reset()
  }

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onSubmit={handleSubmit}
      className="space-y-4 max-w-md"
    >
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Name</label>
        <input
          type="text"
          value={form.values.name}
          onChange={(e) => form.setValue("name", e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Email</label>
        <input
          type="email"
          value={form.values.email}
          onChange={(e) => form.setValue("email", e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Message</label>
        <textarea
          value={form.values.message}
          onChange={(e) => form.setValue("message", e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          rows={4}
        />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={!form.isDirty}
          className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
        >
          Submit
        </button>
        <button
          type="button"
          onClick={form.reset}
          className="flex-1 py-2 rounded-lg bg-muted text-foreground font-medium hover:bg-muted/80 transition-colors"
        >
          Reset
        </button>
      </div>
    </motion.form>
  )
}

export default FormExample
