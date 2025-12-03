"use client"

import { useState, useCallback } from "react"

// Custom Hook for form state management
interface FormState {
  [key: string]: any
}

interface UseFormStateReturn<T extends FormState> {
  values: T
  setValue: (field: keyof T, value: any) => void
  setValues: (values: Partial<T>) => void
  reset: () => void
  isDirty: boolean
}

export function useFormState<T extends FormState>(initialValues: T): UseFormStateReturn<T> {
  const [values, setValues] = useState<T>(initialValues)
  const [isDirty, setIsDirty] = useState(false)

  const setValue = useCallback((field: keyof T, value: any) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    setIsDirty(true)
  }, [])

  const handleSetValues = useCallback((newValues: Partial<T>) => {
    setValues((prev) => ({ ...prev, ...newValues }))
    setIsDirty(true)
  }, [])

  const reset = useCallback(() => {
    setValues(initialValues)
    setIsDirty(false)
  }, [initialValues])

  return {
    values,
    setValue,
    setValues: handleSetValues,
    reset,
    isDirty,
  }
}
